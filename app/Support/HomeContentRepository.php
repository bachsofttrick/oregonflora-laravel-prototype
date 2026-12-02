<?php

namespace App\Support;

use DOMDocument;
use DOMElement;
use DOMNode;
use DOMXPath;

final class HomeContentRepository
{
    private const string DEFAULT_CONTENT_PATH = 'content/home';

    private const array MS_WORD_REPLACEMENTS = [
        "\xC2\xAB" => '<<',
        "\xC2\xBB" => '>>',
        "\xE2\x80\x98" => "'",
        "\xE2\x80\x99" => "'",
        "\xE2\x80\x9A" => "'",
        "\xE2\x80\x9B" => "'",
        "\xE2\x80\x9C" => '"',
        "\xE2\x80\x9D" => '"',
        "\xE2\x80\x9E" => '"',
        "\xE2\x80\x9F" => '"',
        "\xE2\x80\xB9" => '<',
        "\xE2\x80\xBA" => '>',
        "\xE2\x80\x93" => '-',
        "\xE2\x80\x94" => '-',
        "\xE2\x80\xA6" => '...',
    ];

    public function __construct(private readonly ?string $contentPath = null) {}

    /**
     * @return list<array{id: string, title: string, byline: string, content: string, excerpt: string, imageSrc: string|null, imageAlt: string, caption: string}>
     */
    public function getNews(int $limit = 3): array
    {
        $entries = array_map(
            fn (array $entry): array => $this->baseItem($entry['xpath'], $entry['node'], $entry['dom']),
            $this->parseDirectory('news')
        );

        return array_slice($entries, 0, $limit);
    }

    /**
     * @return list<array{id: string, title: string, byline: string, content: string, excerpt: string, imageSrc: string|null, imageAlt: string, caption: string, date: string, time: string, location: string}>
     */
    public function getEvents(int $limit = 1): array
    {
        $entries = $this->parseDirectory('events');

        usort($entries, function (array $left, array $right): int {
            $leftDate = strtotime($this->text($left['xpath'], $left['node'], 'date'));
            $rightDate = strtotime($this->text($right['xpath'], $right['node'], 'date'));

            return [$leftDate ?: PHP_INT_MAX, $left['fileName']] <=> [$rightDate ?: PHP_INT_MAX, $right['fileName']];
        });

        $events = array_map(
            fn (array $entry): array => $this->toEventItem($entry['xpath'], $entry['node'], $entry['dom']),
            $entries
        );

        return array_slice($events, 0, $limit);
    }

    /**
     * @return list<array{fileName: string, dom: DOMDocument, xpath: DOMXPath, node: DOMNode}>
     */
    private function parseDirectory(string $section): array
    {
        $directory = ($this->contentPath ?? base_path(self::DEFAULT_CONTENT_PATH)).'/'.$section;

        if (! is_dir($directory)) {
            return [];
        }

        $files = glob($directory.'/*.html') ?: [];
        rsort($files);

        $itemClass = $section === 'news' ? 'news-item' : 'event-item';
        $entries = [];

        foreach ($files as $file) {
            $html = file_get_contents($file);

            if ($html === false) {
                continue;
            }

            [$dom, $xpath] = $this->parseHtml($html);
            $node = $xpath->query($this->classQuery($itemClass))->item(0);

            if (! $node instanceof DOMNode) {
                continue;
            }

            $entries[] = [
                'fileName' => basename($file),
                'dom' => $dom,
                'xpath' => $xpath,
                'node' => $node,
            ];
        }

        return $entries;
    }

    /**
     * @return array{DOMDocument, DOMXPath}
     */
    private function parseHtml(string $html): array
    {
        $dom = new DOMDocument;
        $previousSetting = libxml_use_internal_errors(true);
        $dom->loadHTML('<?xml encoding="UTF-8"?>'.$html, LIBXML_NOERROR | LIBXML_NOWARNING);
        libxml_clear_errors();
        libxml_use_internal_errors($previousSetting);

        return [$dom, new DOMXPath($dom)];
    }

    private function classQuery(string $class): string
    {
        return "//div[contains(concat(' ', normalize-space(@class), ' '), ' ".$class." ')]";
    }

    private function childQuery(string $class): string
    {
        return ".//div[contains(concat(' ', normalize-space(@class), ' '), ' ".$class." ')]";
    }

    private function text(DOMXPath $xpath, DOMNode $context, string $class): string
    {
        $node = $xpath->query($this->childQuery($class), $context)->item(0);

        return $this->clean($node?->textContent ?? '');
    }

    private function safeHtml(DOMXPath $xpath, DOMNode $context, DOMDocument $dom, string $class): string
    {
        $node = $xpath->query($this->childQuery($class), $context)->item(0);

        if (! $node instanceof DOMNode) {
            return '';
        }

        $this->sanitize($node, $xpath);

        $html = '';

        foreach ($node->childNodes as $child) {
            $html .= $dom->saveHTML($child);
        }

        return $this->clean($html);
    }

    private function sanitize(DOMNode $context, DOMXPath $xpath): void
    {
        $dangerous = [];
        $query = './/script|.//style|.//iframe|.//object|.//embed|.//form|.//link|.//meta|.//svg|.//math';

        foreach ($xpath->query($query, $context) as $node) {
            $dangerous[] = $node;
        }

        foreach ($dangerous as $node) {
            $node->parentNode?->removeChild($node);
        }

        $attributes = [];

        foreach ($xpath->query('.//@*', $context) as $attribute) {
            $attributes[] = $attribute;
        }

        foreach ($attributes as $attribute) {
            $parent = $attribute->parentNode;
            $name = strtolower($attribute->name);
            $isLink = $parent instanceof DOMElement && strtolower($parent->tagName) === 'a';
            $isImage = $parent instanceof DOMElement && strtolower($parent->tagName) === 'img';

            $allowed = match ($name) {
                'href' => $isLink && $this->isSafeUrl($attribute->value),
                'src' => $isImage && $this->isSafeUrl($attribute->value),
                'alt', 'title' => $isImage,
                default => false,
            };

            if (! $allowed && $parent instanceof DOMElement) {
                $parent->removeAttributeNode($attribute);
            }
        }
    }

    private function isSafeUrl(string $url): bool
    {
        if (str_starts_with($url, '/') && ! str_starts_with($url, '//')) {
            return true;
        }

        $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));

        return in_array($scheme, ['http', 'https', 'mailto'], true);
    }

    /**
     * @return array{src: string|null, alt: string}
     */
    private function image(DOMXPath $xpath, DOMNode $context): array
    {
        $image = $xpath->query('.//img', $context)->item(0);

        if (! $image instanceof DOMElement) {
            return ['src' => null, 'alt' => ''];
        }

        $fileName = $this->publicImageName($image->getAttribute('src'));

        return [
            'src' => $fileName === '' ? null : '/images/home/'.$fileName,
            'alt' => $this->clean($image->getAttribute('alt')),
        ];
    }

    private function publicImageName(string $source): string
    {
        $baseName = basename(parse_url($source, PHP_URL_PATH) ?: $source);
        $safeName = preg_replace('/[^A-Za-z0-9._-]+/', '-', $baseName) ?? '';

        return trim($safeName, '-');
    }

    /**
     * @return array{id: string, title: string, byline: string, content: string, excerpt: string, imageSrc: string|null, imageAlt: string, caption: string}
     */
    /**
     * @return array{id: string, title: string, byline: string, content: string, excerpt: string, imageSrc: string|null, imageAlt: string, caption: string, date: string, time: string, location: string}
     */
    private function toEventItem(DOMXPath $xpath, DOMNode $context, DOMDocument $dom): array
    {
        return [
            ...$this->baseItem($xpath, $context, $dom),
            'date' => $this->text($xpath, $context, 'date'),
            'time' => $this->text($xpath, $context, 'time'),
            'location' => $this->safeHtml($xpath, $context, $dom, 'location'),
        ];
    }

    /**
     * @return array{id: string, title: string, byline: string, content: string, excerpt: string, imageSrc: string|null, imageAlt: string, caption: string}
     */
    private function baseItem(DOMXPath $xpath, DOMNode $context, DOMDocument $dom): array
    {
        $title = $this->text($xpath, $context, 'title');
        $content = $this->safeHtml($xpath, $context, $dom, 'content');
        $image = $this->image($xpath, $context);

        return [
            'id' => $this->id($title),
            'title' => $title,
            'byline' => $this->text($xpath, $context, 'byline'),
            'content' => $content,
            'excerpt' => $this->excerpt($content),
            'imageSrc' => $image['src'],
            'imageAlt' => $image['alt'],
            'caption' => $this->text($xpath, $context, 'caption'),
        ];
    }

    private function id(string $title): string
    {
        $slug = str_replace(' ', '-', strtolower($title));
        $slug = preg_replace('/[^a-z_-]/', '', $slug) ?? '';

        return substr($slug, 0, 20);
    }

    private function excerpt(string $content): string
    {
        $text = trim(preg_replace('/\s+/', ' ', strip_tags($content)) ?? '');

        if (mb_strlen($text) <= 170) {
            return $text;
        }

        $prefix = mb_substr($text, 0, 170);
        $lastSpace = mb_strrpos($prefix, ' ');

        return $lastSpace === false ? trim($prefix) : trim(mb_substr($prefix, 0, $lastSpace));
    }

    private function clean(string $value): string
    {
        $value = strtr($value, self::MS_WORD_REPLACEMENTS);
        $value = preg_replace('/[^\x20-\x7E]+/', '', $value) ?? '';

        return trim($value);
    }
}
