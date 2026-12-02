<?php

use App\Support\HomeContentRepository;
use Inertia\Testing\AssertableInertia;

beforeEach(function () {
    $this->withoutVite();

    $this->contentPath = sys_get_temp_dir().'/oregonflora-home-'.bin2hex(random_bytes(6));

    mkdir($this->contentPath.'/news', 0777, true);
    mkdir($this->contentPath.'/events', 0777, true);

    file_put_contents($this->contentPath.'/news/news2024-01-01.html', <<<'HTML'
<div class="news-item">
    <div class="title">News “One”</div>
    <img src="images/My Photo.jpg" alt="A photo" />
    <div class="caption">A caption</div>
    <div class="byline">by Tester</div>
    <div class="content">
        <p onclick="alert(1)">Hello <strong>world</strong></p>
        <script>alert(2)</script>
        <a href="javascript:alert(3)" onclick="bad()">Bad link</a>
        <a href="https://example.com">Good link</a>
    </div>
</div>
HTML);

    file_put_contents($this->contentPath.'/news/news2023-01-01.html', <<<'HTML'
<div class="news-item">
    <div class="title">Older news</div>
    <div class="content"><p>Second story</p></div>
</div>
HTML);

    file_put_contents($this->contentPath.'/news/news2022-01-01.html', <<<'HTML'
<div class="news-item">
    <div class="title">Third news</div>
    <div class="content"><p>Third story</p></div>
</div>
HTML);

    file_put_contents($this->contentPath.'/news/news2021-01-01.html', <<<'HTML'
<div class="news-item">
    <div class="title">Fourth news</div>
    <div class="content"><p>Fourth story</p></div>
</div>
HTML);

    file_put_contents($this->contentPath.'/events/event2026-06-20.html', <<<'HTML'
<div class="event-item">
    <div class="date">Sat 20 June 2026</div>
    <div class="time">10:00 am - 4:00 pm</div>
    <div class="title">Pollinator Festival</div>
    <div class="content">Join us <a href="https://example.org" target="_blank">here</a>.</div>
    <div class="location">Dancing Oaks<br />Monmouth, OR</div>
</div>
HTML);

    file_put_contents($this->contentPath.'/events/event2026-05-01.html', <<<'HTML'
<div class="event-item">
    <div class="date">Fri 1 May 2026</div>
    <div class="time">9:00 am</div>
    <div class="title">Spring Event</div>
    <div class="content">An earlier event.</div>
    <div class="location">Corvallis</div>
</div>
HTML);

    $this->app->instance(HomeContentRepository::class, new HomeContentRepository($this->contentPath));
});

afterEach(function () {
    foreach (glob($this->contentPath.'/news/*') ?: [] as $file) {
        unlink($file);
    }

    foreach (glob($this->contentPath.'/events/*') ?: [] as $file) {
        unlink($file);
    }

    rmdir($this->contentPath.'/news');
    rmdir($this->contentPath.'/events');
    rmdir($this->contentPath);
});

it('renders the home page with the newest news and soonest event', function () {
    $response = $this->get('/');

    $response->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('home')
            ->has('news', 3)
            ->where('news.0.title', 'News "One"')
            ->where('news.0.byline', 'by Tester')
            ->where('news.0.imageSrc', '/images/home/My-Photo.jpg')
            ->where('news.0.imageAlt', 'A photo')
            ->where('news.0.caption', 'A caption')
            ->where('news.1.title', 'Older news')
            ->where('news.2.title', 'Third news')
            ->has('event', 1)
            ->where('event.0.title', 'Spring Event')
            ->where('event.0.date', 'Fri 1 May 2026')
            ->where('event.0.time', '9:00 am')
            ->where('event.0.location', 'Corvallis')
        );
});

it('cleans legacy markup and smart characters in the rendered props', function () {
    $response = $this->get('/');

    $response->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('home')
            ->where('news.0.content', fn (string $content): bool => str_contains($content, '<strong>world</strong>')
                && ! str_contains($content, 'onclick')
                && ! str_contains($content, 'javascript:')
                && ! str_contains($content, '<script'))
            ->where('news.0.excerpt', fn (string $excerpt): bool => str_contains($excerpt, 'Hello world')
                && ! str_contains($excerpt, '<p'))
        );
});
