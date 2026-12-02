<?php

namespace App\Support;

use App\Models\CharacterDescription;
use App\Models\ChecklistTaxon;
use App\Models\Taxon;
use App\Models\TaxonDescriptionStatement;
use App\Models\TaxonEnumTree;
use App\Models\TaxonImage;
use App\Models\TaxonLink;
use App\Models\TaxonStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Query\JoinClause;

final class TaxonProfileRepository
{
    private const GENUS_RANK = 180;

    private const SPECIES_RANK = 220;

    private const IMAGE_SORT_CUTOFF = 100;

    private const OREGON_CHECKLIST_ID = 1;

    private const GARDEN_CHECKLIST_ID = 54;

    private const RARE_CHECKLIST_ID = 14948;

    private const NOXIOUS_WEED_CHARACTER = 240;

    /** @var array<int, string> */
    private const CONSERVATION_CHARACTERS = [242 => 'federal', 243 => 'state', 244 => 'heritage'];

    private const IMAGE_BASES = ['HumanObservation', 'PreservedSpecimen', 'LivingSpecimen'];

    /** @var array<int, string> */
    private const IMAGE_COLUMNS = [
        'media.mediaID as imgid',
        'media.url',
        'media.thumbnailUrl as thumbnailurl',
        'media.creator as photographer',
        'media.copyright',
        'media.rights as media_rights',
        'collection.rights as collection_rights',
        'collection.rightsholder',
        'media.notes',
        'occurrence.occid',
        'occurrence.year',
        'occurrence.month',
        'occurrence.day',
        'occurrence.country',
        'occurrence.stateProvince as stateprovince',
        'occurrence.county',
        'occurrence.locality',
        'occurrence.recordedBy as recordedby',
        'occurrence.basisOfRecord as basisofrecord',
        'collection.collectionName as collectionname',
    ];

    /**
     * @return array<string, mixed>
     */
    public function profile(Taxon $taxon): array
    {
        $tid = (int) $taxon->tid;
        $status = $taxon->statuses()->forAuthority()->first();
        $checklistIds = $this->specialChecklistIds($tid);
        $subspeciesTids = $this->subspeciesTids($taxon);
        $webLinks = $this->webLinks($taxon);

        return [
            'tid' => $tid,
            'sciname' => (string) $taxon->sciname,
            'author' => (string) $taxon->author,
            'parentTid' => $status?->parenttid === null ? null : (int) $status->parenttid,
            'rankId' => (int) $taxon->rankID,
            'vernacular' => $this->vernacular($taxon),
            'family' => $this->family($tid),
            'origin' => $this->origin($tid),
            'descriptions' => $this->descriptions($tid),
            'imagesBasis' => $this->images($taxon, $subspeciesTids),
            'taxalinks' => $webLinks['links'],
            'synonyms' => $this->synonyms($tid),
            'acceptedSynonyms' => $this->acceptedSynonyms($tid),
            'gardenId' => $this->gardenId($taxon, $checklistIds),
            'rarePlantFactSheet' => $webLinks['rarePlantFactSheet'],
            'specialChecklists' => $checklistIds,
            'characteristics' => $this->characteristics($tid),
            'spp' => $this->subspeciesProfiles($subspeciesTids),
        ];
    }

    /**
     * @return array{basename: string, names: array<int, string>}
     */
    private function vernacular(Taxon $taxon): array
    {
        return [
            'basename' => (string) ($taxon->vernaculars()->basename()->value('VernacularName') ?? ''),
            'names' => $taxon->vernaculars()->english()
                ->orderBy('SortSequence')
                ->pluck('VernacularName')
                ->map(static fn ($name): string => (string) $name)
                ->all(),
        ];
    }

    /**
     * @return array{family: string, tid: int|null}|null
     */
    private function family(int $tid): ?array
    {
        $status = TaxonStatus::query()
            ->forAuthority()
            ->where('tidaccepted', $tid)
            ->whereNotNull('family')
            ->with('familyTaxon')
            ->first();

        if ($status === null) {
            return null;
        }

        return [
            'family' => (string) $status->family,
            'tid' => $status->familyTaxon?->tid === null ? null : (int) $status->familyTaxon->tid,
        ];
    }

    private function origin(int $tid): ?string
    {
        $nativity = ChecklistTaxon::query()->oregon()->where('tid', $tid)->value('nativity');

        return $nativity === null ? null : (string) $nativity;
    }

    /**
     * @return array<int, array{caption: string, profile: int, source: string, url: string|null, desc: array<int, string>}>
     */
    private function descriptions(int $tid): array
    {
        $rows = TaxonDescriptionStatement::query()
            ->join('taxadescrblock as block', 'block.tdbid', '=', 'taxadescrstmts.tdbid')
            ->where('block.tid', $tid)
            ->orderBy('block.displaylevel')
            ->orderBy('taxadescrstmts.sortsequence')
            ->get([
                'block.tdbid as tdbid',
                'block.caption as caption',
                'block.source as source',
                'block.sourceurl as url',
                'block.tdProfileID as profile',
                'taxadescrstmts.heading as heading',
                'taxadescrstmts.statement as statement',
                'taxadescrstmts.displayheader as displayheader',
            ]);

        $descriptions = [];
        $indexes = [];

        foreach ($rows as $row) {
            $blockId = (int) $row->tdbid;

            if (! array_key_exists($blockId, $indexes)) {
                $indexes[$blockId] = count($descriptions);
                $descriptions[] = [
                    'caption' => $this->sanitizeHtml((string) $row->caption),
                    'profile' => (int) $row->profile,
                    'source' => $this->sanitizeHtml((string) $row->source),
                    'url' => $row->url === null ? null : (string) $row->url,
                    'desc' => [],
                ];
            }

            $statement = $this->sanitizeHtml((string) $row->statement);

            if ($row->displayheader && $row->heading) {
                $statement = '<b>'.$this->sanitizeHtml((string) $row->heading).'</b>: '.$statement;
            }

            $descriptions[$indexes[$blockId]]['desc'][] = $statement;
        }

        return $descriptions;
    }

    private function sanitizeHtml(?string $html): string
    {
        if ($html === null || $html === '') {
            return '';
        }

        $allowedTags = ['p', 'br', 'b', 'strong', 'i', 'em', 'small', 'u', 'ul', 'ol', 'li', 'div', 'span', 'sub', 'sup', 'blockquote', 'h2', 'h3', 'h4'];
        $clean = strip_tags($html, '<'.implode('><', $allowedTags).'>');
        $clean = preg_replace('/<('.implode('|', $allowedTags).')\b[^>]*>/i', '<$1>', $clean) ?? $clean;

        return trim($clean);
    }

    /**
     * @param  array<int, int>  $subspeciesTids
     * @return array<string, array<int, array<string, mixed>>>
     */
    private function images(Taxon $taxon, array $subspeciesTids): array
    {
        $images = array_fill_keys(self::IMAGE_BASES, []);

        if ((int) $taxon->rankID <= self::GENUS_RANK) {
            return $images;
        }

        $rows = $this->imageQuery([(int) $taxon->tid, ...$subspeciesTids])
            ->get(self::IMAGE_COLUMNS);

        foreach ($rows as $row) {
            $image = $this->formatImage($row->toArray());
            $basis = (string) $image['basisofrecord'];

            if (array_key_exists($basis, $images)) {
                $images[$basis][] = $image;
            }
        }

        return $images;
    }

    /**
     * @param  array<int, int>  $tids
     */
    private function imageQuery(array $tids): Builder
    {
        return TaxonImage::query()
            ->join('omoccurrences as occurrence', 'occurrence.occid', '=', 'media.occid')
            ->join('omcollections as collection', 'collection.collID', '=', 'occurrence.collid')
            ->whereIn('media.tid', $tids)
            ->where('media.sortSequence', '<', self::IMAGE_SORT_CUTOFF)
            ->orderBy('media.sortSequence');
    }

    /**
     * @param  array<string, mixed>  $image
     * @return array<string, mixed>
     */
    private function formatImage(array $image): array
    {
        foreach (['imgid', 'occid', 'year', 'month', 'day'] as $key) {
            $image[$key] = $image[$key] === null || $image[$key] === '' ? null : (int) $image[$key];
        }

        $copyright = trim((string) ($image['copyright'] ?? ''));
        $mediaRights = trim((string) ($image['media_rights'] ?? ''));
        $collectionRights = trim((string) ($image['collection_rights'] ?? ''));
        $rightsholder = trim((string) ($image['rightsholder'] ?? ''));
        $photographer = trim((string) ($image['photographer'] ?? ''));

        $license = '';
        if ($this->isLicenseValue($mediaRights)) {
            $license = $mediaRights;
        } elseif ($this->isLicenseValue($collectionRights)) {
            $license = $collectionRights;
        } elseif ($this->isLicenseValue($copyright)) {
            $license = $copyright;
        }

        $holder = $this->isLicenseValue($copyright) ? '' : $copyright;
        if ($holder === '') {
            $holder = $rightsholder;
        }
        if ($holder === '' && $mediaRights !== '' && ! $this->isLicenseValue($mediaRights)) {
            $holder = trim((string) preg_replace('/^\s*©\s*/u', '', $mediaRights));
        }
        if ($holder === '') {
            $holder = $photographer;
        }

        $publicDomain = (bool) preg_match('#creativecommons\.org/publicdomain/(zero|mark)/#i', $license)
            || (bool) preg_match('/^(CC0|Public Domain)\b/i', $license);

        $image['publicDomain'] = $publicDomain;
        $image['copyrightHolder'] = $publicDomain ? '' : $holder;
        $image['licenseUrl'] = preg_match('/^https?:\/\//i', $license) ? $license : '';
        $image['licenseLabel'] = $this->licenseLabel($license);
        $image['rights'] = $image['licenseUrl'] ?: $image['licenseLabel'];
        $image['fulldate'] = $this->fullDate($image);

        return $image;
    }

    private function isLicenseValue(string $value): bool
    {
        if ($value === '') {
            return false;
        }

        return (bool) preg_match('/creativecommons\.org\/(licenses|publicdomain)\//i', $value)
            || (bool) preg_match('/^(CC0|CC[ -]BY|Creative Commons|Public Domain)\b/i', $value);
    }

    private function licenseLabel(string $license): string
    {
        $license = trim($license);

        if ($license === '') {
            return '';
        }

        if (preg_match('#creativecommons\.org/publicdomain/zero/([0-9.]+)#i', $license, $matches)) {
            return 'CC0 '.$matches[1];
        }

        if (preg_match('#creativecommons\.org/licenses/([^/]+)/([0-9.]+)#i', $license, $matches)) {
            return 'CC '.strtoupper($matches[1]).' '.$matches[2];
        }

        return $license;
    }

    /**
     * @param  array<string, mixed>  $image
     */
    private function fullDate(array $image): string
    {
        if ($image['year'] && $image['month'] && $image['day']) {
            $date = strtotime(sprintf('%04d-%02d-%02d', $image['year'], $image['month'], $image['day']));

            return $date === false ? '' : date('F j, Y', $date);
        }

        if (! $image['year'] && is_string($image['notes'] ?? null) && $image['notes'] !== '') {
            $date = strtotime(trim(str_replace('Photographed:', '', $image['notes'])));

            return $date === false ? '' : date('F j, Y', $date);
        }

        return '';
    }

    /**
     * @return array{links: array<int, array{url: string, title: string}>, rarePlantFactSheet: string}
     */
    private function webLinks(Taxon $taxon): array
    {
        $ancestorTids = TaxonEnumTree::query()
            ->forAuthority()
            ->where('tid', $taxon->tid)
            ->pluck('parenttid')
            ->all();

        $rows = TaxonLink::query()
            ->whereIn('tid', [(int) $taxon->tid, ...$ancestorTids])
            ->orderBy('sortsequence')
            ->orderBy('title')
            ->get(['url', 'title']);

        $links = [];
        $rarePlantFactSheet = '';

        foreach ($rows as $row) {
            if (strcasecmp((string) $row->title, 'Rare Plant Fact Sheet') === 0) {
                $rarePlantFactSheet = (string) $row->url;

                continue;
            }

            $links[] = [
                'url' => str_replace('--SCINAME--', (string) $taxon->sciname, (string) $row->url),
                'title' => (string) $row->title,
            ];
        }

        return ['links' => $links, 'rarePlantFactSheet' => $rarePlantFactSheet];
    }

    /**
     * @return array<int, array{sciname: string, author: string, tid: int, nomenclaturalStatus: string|null, notes: string|null}>
     */
    private function synonyms(int $tid): array
    {
        return TaxonStatus::query()
            ->forAuthority()
            ->where('taxstatus.tidaccepted', $tid)
            ->where('taxstatus.tid', '!=', $tid)
            ->where('taxstatus.sortsequence', '<', 90)
            ->join('taxa as synonym', 'synonym.tid', '=', 'taxstatus.tid')
            ->join('fmchklsttaxalink as checklist', 'checklist.tid', '=', 'taxstatus.tid')
            ->where('checklist.clid', self::OREGON_CHECKLIST_ID)
            ->orderBy('taxstatus.sortsequence')
            ->orderBy('synonym.sciname')
            ->get([
                'synonym.sciname as sciname',
                'synonym.author as author',
                'synonym.tid as tid',
                'synonym.nomenclaturalStatus as nomenclaturalStatus',
                'checklist.notes as notes',
            ])
            ->map(static fn ($row): array => [
                'sciname' => (string) $row->sciname,
                'author' => (string) $row->author,
                'tid' => (int) $row->tid,
                'nomenclaturalStatus' => $row->nomenclaturalStatus === null ? null : (string) $row->nomenclaturalStatus,
                'notes' => $row->notes === null ? null : (string) $row->notes,
            ])
            ->all();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function acceptedSynonyms(int $tid): array
    {
        $rows = TaxonStatus::query()
            ->forAuthority()
            ->where('taxstatus.tid', $tid)
            ->where('taxstatus.tidaccepted', '!=', $tid)
            ->join('taxa as accepted', 'accepted.tid', '=', 'taxstatus.tidaccepted')
            ->orderBy('accepted.sciname')
            ->get(['accepted.tid as tid', 'accepted.sciname as sciname', 'accepted.author as author']);

        $profiles = [];

        foreach ($rows as $row) {
            $accepted = Taxon::find((int) $row->tid);
            $status = $accepted?->statuses()->forAuthority()->first();
            $profiles[] = [
                'tid' => (int) $row->tid,
                'sciname' => (string) $row->sciname,
                'author' => (string) $row->author,
                'parentTid' => $status?->parenttid === null ? null : (int) $status->parenttid,
                'rankId' => $accepted?->rankID === null ? -1 : (int) $accepted->rankID,
                'vernacular' => $accepted === null ? ['basename' => '', 'names' => []] : $this->vernacular($accepted),
                'imagesBasis' => $this->singleImage((int) $row->tid),
            ];
        }

        return $profiles;
    }

    /**
     * @return array<string, array<int, array<string, mixed>>>
     */
    private function singleImage(int $tid): array
    {
        $images = array_fill_keys(self::IMAGE_BASES, []);
        $row = $this->imageQuery([$tid])->first(self::IMAGE_COLUMNS);

        if ($row !== null) {
            $image = $this->formatImage($row->toArray());
            $basis = (string) $image['basisofrecord'];

            if (array_key_exists($basis, $images)) {
                $images[$basis][] = $image;
            }
        }

        return $images;
    }

    /**
     * @return array<int, int>
     */
    private function specialChecklistIds(int $tid): array
    {
        return ChecklistTaxon::query()
            ->join('fmchecklists as checklist', 'checklist.clid', '=', 'fmchklsttaxalink.clid')
            ->where('fmchklsttaxalink.tid', $tid)
            ->where(function (Builder $query): void {
                $query->where('checklist.parentclid', self::GARDEN_CHECKLIST_ID)
                    ->orWhere('checklist.clid', self::GARDEN_CHECKLIST_ID)
                    ->orWhere('checklist.clid', self::RARE_CHECKLIST_ID);
            })
            ->pluck('checklist.clid')
            ->map(static fn ($id): int => (int) $id)
            ->all();
    }

    /**
     * @param  array<int, int>  $checklistIds
     */
    private function gardenId(Taxon $taxon, array $checklistIds): int
    {
        if (in_array(self::GARDEN_CHECKLIST_ID, $checklistIds, true)) {
            return (int) $taxon->tid;
        }

        if ((int) $taxon->rankID > self::SPECIES_RANK) {
            $parentTid = (int) ($taxon->statuses()->forAuthority()->value('parenttid') ?? 0);

            if ($parentTid > 0 && in_array(self::GARDEN_CHECKLIST_ID, $this->specialChecklistIds($parentTid), true)) {
                return $parentTid;
            }
        }

        return -1;
    }

    /**
     * @return array<string, mixed>
     */
    private function characteristics(int $tid): array
    {
        $rows = CharacterDescription::query()
            ->forCharacters([self::NOXIOUS_WEED_CHARACTER, ...array_keys(self::CONSERVATION_CHARACTERS)])
            ->join('kmcs as state', function (JoinClause $join): void {
                $join->on('state.cid', '=', 'kmdescr.cid')->on('state.cs', '=', 'kmdescr.cs');
            })
            ->join('kmcharacters as character', 'character.cid', '=', 'kmdescr.cid')
            ->where('kmdescr.tid', $tid)
            ->get(['kmdescr.cid as cid', 'state.charStateName as state']);

        $characteristics = [];

        foreach ($rows as $row) {
            $cid = (int) $row->cid;

            if ($cid === self::NOXIOUS_WEED_CHARACTER) {
                $characteristics['noxious_weed'] = (string) $row->state;

                continue;
            }

            if (array_key_exists($cid, self::CONSERVATION_CHARACTERS)) {
                $characteristics['conservation_status'][self::CONSERVATION_CHARACTERS[$cid]] = (string) $row->state;
            }
        }

        return $characteristics;
    }

    /**
     * @return array<int, int>
     */
    private function subspeciesTids(Taxon $taxon): array
    {
        if ((int) $taxon->rankID < 140) {
            return [];
        }

        return Taxon::query()
            ->join('taxaenumtree as tree', 'tree.tid', '=', 'taxa.tid')
            ->join('taxstatus as status', 'status.tidaccepted', '=', 'taxa.tid')
            ->join('fmchklsttaxalink as checklist', 'checklist.tid', '=', 'taxa.tid')
            ->where('tree.parenttid', $taxon->tid)
            ->where('tree.taxauthid', 1)
            ->where('status.taxauthid', 1)
            ->where('taxa.rankID', '>=', self::SPECIES_RANK)
            ->where('checklist.clid', self::OREGON_CHECKLIST_ID)
            ->orderBy('taxa.sciname')
            ->distinct()
            ->pluck('taxa.tid')
            ->map(static fn ($id): int => (int) $id)
            ->all();
    }

    /**
     * @param  array<int, int>  $subspeciesTids
     * @return array<int, array<string, mixed>>
     */
    private function subspeciesProfiles(array $subspeciesTids): array
    {
        $profiles = [];

        foreach ($subspeciesTids as $tid) {
            $taxon = Taxon::find($tid);

            if ($taxon !== null) {
                $profiles[] = $this->minimalProfile($taxon);
            }
        }

        return $profiles;
    }

    /**
     * @return array<string, mixed>
     */
    private function minimalProfile(Taxon $taxon): array
    {
        $status = $taxon->statuses()->forAuthority()->first();

        return [
            'tid' => (int) $taxon->tid,
            'sciname' => (string) $taxon->sciname,
            'author' => (string) $taxon->author,
            'parentTid' => $status?->parenttid === null ? null : (int) $status->parenttid,
            'rankId' => (int) $taxon->rankID,
            'vernacular' => $this->vernacular($taxon),
            'imagesBasis' => $this->singleImage((int) $taxon->tid),
        ];
    }
}
