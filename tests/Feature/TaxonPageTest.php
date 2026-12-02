<?php

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function (): void {
    $this->withoutVite();

    Schema::create('taxa', function (Blueprint $table): void {
        $table->integer('tid')->primary();
        $table->string('sciname');
        $table->string('author');
        $table->unsignedSmallInteger('rankID');
        $table->string('nomenclaturalStatus')->nullable();
    });

    Schema::create('taxstatus', function (Blueprint $table): void {
        $table->integer('tid');
        $table->integer('tidaccepted');
        $table->integer('taxauthid');
        $table->integer('parenttid')->nullable();
        $table->string('family')->nullable();
        $table->integer('sortsequence')->default(50);
    });

    Schema::create('taxavernaculars', function (Blueprint $table): void {
        $table->integer('VID')->primary();
        $table->integer('TID');
        $table->string('VernacularName');
        $table->string('Language');
        $table->integer('SortSequence')->nullable();
    });

    Schema::create('taxalinks', function (Blueprint $table): void {
        $table->integer('tlid')->primary();
        $table->integer('tid');
        $table->string('url');
        $table->string('title');
        $table->integer('sortsequence');
    });

    Schema::create('taxadescrblock', function (Blueprint $table): void {
        $table->integer('tdbid')->primary();
        $table->integer('tid');
        $table->string('caption');
        $table->string('source')->nullable();
        $table->string('sourceurl')->nullable();
        $table->integer('tdProfileID');
        $table->integer('displaylevel');
    });

    Schema::create('taxadescrstmts', function (Blueprint $table): void {
        $table->integer('tdsid')->primary();
        $table->integer('tdbid');
        $table->string('heading')->nullable();
        $table->text('statement');
        $table->boolean('displayheader');
        $table->integer('sortsequence');
    });

    Schema::create('taxaenumtree', function (Blueprint $table): void {
        $table->integer('tid');
        $table->integer('taxauthid');
        $table->integer('parenttid');
    });

    Schema::create('fmchklsttaxalink', function (Blueprint $table): void {
        $table->integer('clTaxaID')->primary();
        $table->integer('tid');
        $table->integer('clid');
        $table->string('nativity')->nullable();
        $table->string('notes')->nullable();
    });

    Schema::create('fmchecklists', function (Blueprint $table): void {
        $table->integer('clid')->primary();
        $table->integer('parentclid')->nullable();
    });

    Schema::create('omoccurrences', function (Blueprint $table): void {
        $table->integer('occid')->primary();
        $table->integer('collid');
        $table->string('basisOfRecord');
        $table->integer('year')->nullable();
        $table->integer('month')->nullable();
        $table->integer('day')->nullable();
        $table->string('country')->nullable();
        $table->string('stateProvince')->nullable();
        $table->string('county')->nullable();
        $table->text('locality')->nullable();
        $table->string('recordedBy')->nullable();
        $table->string('notes')->nullable();
    });

    Schema::create('omcollections', function (Blueprint $table): void {
        $table->integer('collID')->primary();
        $table->string('collectionName')->nullable();
        $table->string('rights')->nullable();
        $table->string('rightsHolder')->nullable();
    });

    Schema::create('media', function (Blueprint $table): void {
        $table->integer('mediaID')->primary();
        $table->integer('tid');
        $table->integer('occid');
        $table->string('url');
        $table->string('thumbnailUrl')->nullable();
        $table->string('creator')->nullable();
        $table->string('copyright')->nullable();
        $table->string('rights')->nullable();
        $table->string('notes')->nullable();
        $table->integer('sortSequence');
    });

    Schema::create('kmdescr', function (Blueprint $table): void {
        $table->integer('tid');
        $table->integer('cid');
        $table->string('cs');
    });

    Schema::create('kmcs', function (Blueprint $table): void {
        $table->integer('stateID')->primary();
        $table->integer('cid');
        $table->string('cs');
        $table->string('charStateName');
    });

    Schema::create('kmcharacters', function (Blueprint $table): void {
        $table->integer('cid')->primary();
    });

    DB::table('taxa')->insert([
        ['tid' => 2837, 'sciname' => 'Arabis aculeolata', 'author' => 'Greene', 'rankID' => 220],
        ['tid' => 96, 'sciname' => 'Brassicaceae', 'author' => '', 'rankID' => 180],
        ['tid' => 2838, 'sciname' => 'Arabis aculeolata var. aculeolata', 'author' => 'Greene', 'rankID' => 230],
    ]);

    DB::table('taxstatus')->insert([
        ['tid' => 2837, 'tidaccepted' => 2837, 'taxauthid' => 1, 'parenttid' => 420, 'family' => 'Brassicaceae', 'sortsequence' => 50],
        ['tid' => 2838, 'tidaccepted' => 2838, 'taxauthid' => 1, 'parenttid' => 2837, 'family' => 'Brassicaceae', 'sortsequence' => 50],
    ]);

    DB::table('taxavernaculars')->insert([
        ['VID' => 1, 'TID' => 2837, 'VernacularName' => 'Waldo rockcress', 'Language' => 'English', 'SortSequence' => 1],
        ['VID' => 2, 'TID' => 2837, 'VernacularName' => 'rockcress', 'Language' => 'Basename', 'SortSequence' => 100],
    ]);

    DB::table('fmchecklists')->insert([['clid' => 1, 'parentclid' => null]]);
    DB::table('fmchklsttaxalink')->insert([
        ['clTaxaID' => 1, 'tid' => 2837, 'clid' => 1, 'nativity' => 'native', 'notes' => null],
        ['clTaxaID' => 2, 'tid' => 2838, 'clid' => 1, 'nativity' => 'native', 'notes' => null],
    ]);

    DB::table('taxaenumtree')->insert([
        ['tid' => 2837, 'taxauthid' => 1, 'parenttid' => 1],
        ['tid' => 2838, 'taxauthid' => 1, 'parenttid' => 2837],
    ]);

    DB::table('taxadescrblock')->insert([
        ['tdbid' => 16500, 'tid' => 2837, 'caption' => 'Flora of Oregon', 'source' => 'Flora of Oregon, volume 2', 'sourceurl' => 'https://oregonflora.org/pages/flora-of-oregon.php', 'tdProfileID' => 1, 'displaylevel' => 2],
        ['tdbid' => 1576, 'tid' => 2837, 'caption' => 'Flora of North America', 'source' => 'Flora of North America', 'sourceurl' => 'http://www.efloras.org/', 'tdProfileID' => 4, 'displaylevel' => 10],
    ]);

    DB::table('taxadescrstmts')->insert([
        ['tdsid' => 1, 'tdbid' => 16500, 'heading' => null, 'statement' => '<P style="color:red">Flowering Mar–Jun <script>alert(1)</script></P>', 'displayheader' => false, 'sortsequence' => 2],
        ['tdsid' => 2, 'tdbid' => 1576, 'heading' => 'General', 'statement' => '<b>Perennials;</b> caudex simple.', 'displayheader' => true, 'sortsequence' => 5],
    ]);

    DB::table('taxalinks')->insert([
        ['tlid' => 1, 'tid' => 1, 'url' => 'http://www.pnwherbaria.org/', 'title' => 'Consortium of Pacific Northwest Herbaria', 'sortsequence' => 2],
        ['tlid' => 2, 'tid' => 1, 'url' => 'http://floranorthamerica.org/?search=--SCINAME--', 'title' => 'Flora of North America', 'sortsequence' => 4],
        ['tlid' => 3, 'tid' => 2837, 'url' => 'https://rare.example/test', 'title' => 'Rare Plant Fact Sheet', 'sortsequence' => 5],
    ]);

    DB::table('omcollections')->insert([
        ['collID' => 1, 'collectionName' => 'OregonFlora Field Photo Collection', 'rights' => 'https://creativecommons.org/licenses/by-nc-sa/4.0/', 'rightsHolder' => 'OregonFlora'],
    ]);

    DB::table('omoccurrences')->insert([
        ['occid' => 1578300, 'collid' => 1, 'basisOfRecord' => 'HumanObservation', 'year' => 2007, 'month' => 4, 'day' => 9, 'country' => 'United States', 'stateProvince' => 'Oregon', 'county' => 'Josephine', 'locality' => 'Eight Dollar Mountain', 'recordedBy' => 'Gerald D. Carr', 'notes' => null],
        ['occid' => 4433147, 'collid' => 1, 'basisOfRecord' => 'PreservedSpecimen', 'year' => null, 'month' => null, 'day' => null, 'country' => 'United States', 'stateProvince' => 'Oregon', 'county' => 'Josephine', 'locality' => 'Galice', 'recordedBy' => 'Lincoln Constance', 'notes' => 'Photographed: Aug 9, 2008'],
    ]);

    DB::table('media')->insert([
        ['mediaID' => 23748617, 'tid' => 2837, 'occid' => 1578300, 'url' => 'https://oregonflora.org/dbimages/photo.jpg', 'thumbnailUrl' => '/imglib/photo_tn.jpg', 'creator' => 'Gerald D. Carr', 'copyright' => 'Gerald D. Carr', 'rights' => null, 'notes' => null, 'sortSequence' => 12],
        ['mediaID' => 23757863, 'tid' => 2837, 'occid' => 4433147, 'url' => 'https://oregonflora.org/dbimages/specimen.jpg', 'thumbnailUrl' => '/imglib/specimen_tn.jpg', 'creator' => '', 'copyright' => 'OSU Herbarium', 'rights' => null, 'notes' => 'Photographed: Aug 9, 2008', 'sortSequence' => 13],
    ]);

    DB::table('kmcharacters')->insert([['cid' => 240]]);
    DB::table('kmcs')->insert([['stateID' => 1, 'cid' => 240, 'cs' => '1', 'charStateName' => 'No']]);
    DB::table('kmdescr')->insert([['tid' => 2837, 'cid' => 240, 'cs' => '1']]);
});

test('an unknown taxon id returns 404', function (): void {
    $this->get('/taxa/999999')->assertNotFound();
});

test('taxon suggestions match scientific and common names', function (): void {
    $this->getJson('/taxa/suggestions?q=arabis')
        ->assertOk()
        ->assertJsonFragment([
            'text' => 'Arabis aculeolata',
            'taxonId' => 2837,
            'tidaccepted' => 2837,
        ]);

    $this->getJson('/taxa/suggestions?q=waldo')
        ->assertOk()
        ->assertJsonFragment(['text' => 'Waldo rockcress', 'taxonId' => 2837]);

    $this->getJson('/taxa/suggestions?q=a')->assertExactJson([]);
});

test('the taxon page renders with the expected profile props', function (): void {
    $this->get('/taxa/2837')
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->component('taxa/show')
            ->where('tid', 2837)
            ->where('sciname', 'Arabis aculeolata')
            ->where('author', 'Greene')
            ->where('parentTid', 420)
            ->where('rankId', 220)
            ->where('vernacular.basename', 'rockcress')
            ->where('vernacular.names.0', 'Waldo rockcress')
            ->where('family.family', 'Brassicaceae')
            ->where('family.tid', 96)
            ->where('origin', 'native')
            ->where('gardenId', -1)
            ->where('rarePlantFactSheet', 'https://rare.example/test')
            ->where('descriptions.0.caption', 'Flora of Oregon')
            ->where('descriptions.1.caption', 'Flora of North America')
            ->where('descriptions.0.desc.0', '<P>Flowering Mar–Jun alert(1)</P>')
            ->where('descriptions.1.desc.0', '<b>General</b>: <b>Perennials;</b> caudex simple.')
            ->where('imagesBasis.HumanObservation.0.url', 'https://oregonflora.org/dbimages/photo.jpg')
            ->where('imagesBasis.HumanObservation.0.licenseLabel', 'CC BY-NC-SA 4.0')
            ->where('imagesBasis.HumanObservation.0.fulldate', 'April 9, 2007')
            ->where('imagesBasis.PreservedSpecimen.0.basisofrecord', 'PreservedSpecimen')
            ->where('imagesBasis.PreservedSpecimen.0.fulldate', 'August 9, 2008')
            ->where('imagesBasis.LivingSpecimen', [])
            ->where('taxalinks.0.title', 'Consortium of Pacific Northwest Herbaria')
            ->where('taxalinks.1.url', 'http://floranorthamerica.org/?search=Arabis aculeolata')
            ->missing('taxalinks.2')
            ->where('spp.0.tid', 2838)
            ->where('characteristics.noxious_weed', 'No')
            ->etc());
});
