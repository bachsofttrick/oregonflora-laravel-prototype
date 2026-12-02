import { Head } from '@inertiajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { TaxonContextSection } from '@/components/site/taxon-context-section';
import { TaxonImageGallery } from '@/components/site/taxon-image-gallery';
import { SiteLayout } from '@/layouts/site-layout';
import type {
    ImageBasis,
    TaxonDescription,
    TaxonLink,
    TaxonProfile,
} from '@/types/taxon';

const GALLERIES: Array<{ basis: ImageBasis; title: string; alt: string }> = [
    { basis: 'HumanObservation', title: 'Photo images', alt: 'Photo of' },
    {
        basis: 'PreservedSpecimen',
        title: 'Herbarium specimens',
        alt: 'Herbarium specimen of',
    },
];

function DescriptionTabs({
    descriptions,
}: {
    descriptions: TaxonDescription[];
}) {
    const [active, setActive] = useState(0);
    const current = descriptions[active];

    if (!current) {
        return null;
    }

    return (
        <section className="description-tabs mt-6">
            <div
                role="tablist"
                aria-label="Descriptions"
                className="flex flex-wrap gap-1 border-b border-[#7a7a6d]"
            >
                {descriptions.map((description, index) => (
                    <button
                        key={description.caption}
                        type="button"
                        role="tab"
                        aria-selected={index === active}
                        onClick={() => setActive(index)}
                        className={`rounded-t-[10px] border border-[#7a7a6d] px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors ${
                            index === active
                                ? 'border-b-2 border-b-[#fbf7ee] bg-[#fbf7ee] text-[#1e352f]'
                                : 'bg-[#1e352f] text-[#dfefd3] hover:text-white'
                        }`}
                    >
                        {description.caption}
                    </button>
                ))}
            </div>
            <div
                role="tabpanel"
                className="border-x border-b border-[#7a7a6d] bg-[#fbf7ee] p-7"
            >
                <h2 className="sr-only">{current.caption}</h2>
                {current.source && (
                    <div className="mb-4 text-right text-sm font-bold italic">
                        [
                        {current.url ? (
                            <a
                                href={current.url}
                                target="_blank"
                                rel="noreferrer"
                                className="underline"
                            >
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: current.source,
                                    }}
                                />
                            </a>
                        ) : (
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: current.source,
                                }}
                            />
                        )}
                        ]
                    </div>
                )}
                <div className="h-[250px] [scrollbar-color:#5fb021_white] space-y-3 overflow-y-auto border-t-2 border-l-2 border-[#cfcac2] bg-white p-4 leading-relaxed">
                    {current.desc.map((paragraph, index) => (
                        <div
                            key={index}
                            dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Show({
    tid,
    sciname,
    author,
    parentTid,
    rankId,
    vernacular,
    family,
    origin,
    descriptions,
    imagesBasis,
    taxalinks,
    synonyms,
    acceptedSynonyms,
    gardenId,
    rarePlantFactSheet,
    specialChecklists,
    spp,
}: TaxonProfile) {
    const title = `${sciname} ${author}`.trim();
    const commonName = vernacular.names[0] ?? vernacular.basename;
    const primaryImage =
        imagesBasis.HumanObservation[0] ??
        imagesBasis.PreservedSpecimen[0] ??
        null;
    const ambiguous = acceptedSynonyms.length > 0;
    const isChooser = rankId <= 180;
    const webLinks = [
        ...taxalinks.filter((link) => !/ipni|usda/i.test(link.title)),
        {
            title: 'IPNI',
            url: `https://www.ipni.org/search?q=${encodeURIComponent(sciname)}`,
        },
        { title: 'USDA PLANTS Database', url: 'https://plants.usda.gov/' },
    ];

    const moreInfo: TaxonLink[] = [];

    if (specialChecklists.includes(14948)) {
        moreInfo.push({
            title: 'Rare Plant Profile',
            url: `https://oregonflora.org/taxa/rare.php?taxon=${tid}`,
        });
    } else if (rarePlantFactSheet) {
        moreInfo.push({
            title: 'Rare Plant Fact Sheet',
            url: rarePlantFactSheet,
        });
    }

    if (gardenId > 0) {
        moreInfo.push({
            title: 'Garden Fact Sheet',
            url: `https://oregonflora.org/taxa/garden.php?taxon=${gardenId}`,
        });
    }

    return (
        <>
            <Head title={title} />
            <div className="mx-auto max-w-[1100px] px-4 py-6 print:px-0">
                <div className="hidden text-sm print:block">
                    {title}
                    <br />
                    {typeof window === 'undefined' ? '' : window.location.href}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">
                            <span className="italic">{sciname}</span> {author}
                        </h1>
                        <h2 className="mt-2 text-2xl text-[#1e352f] italic">
                            {commonName}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="rounded bg-gradient-to-b from-[#5fb021] to-[#468019] px-4 py-1.5 text-sm font-semibold text-white print:hidden"
                    >
                        Print page
                    </button>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <div className="min-w-0">
                        {primaryImage && (
                            <figure className="print:hidden">
                                <img
                                    src={primaryImage.url}
                                    alt={sciname}
                                    className="h-[485px] w-full object-cover"
                                />
                                {primaryImage.copyrightHolder && (
                                    <figcaption className="mt-1 text-right text-sm text-[#5a6b61]">
                                        {primaryImage.copyrightHolder}
                                    </figcaption>
                                )}
                            </figure>
                        )}

                        {ambiguous && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-[#1e352f]">
                                    In Oregon, this name is a synonym for the
                                    following accepted{' '}
                                    {acceptedSynonyms.length === 1
                                        ? 'taxon'
                                        : 'taxa'}
                                    :
                                </h2>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {acceptedSynonyms.map((accepted) => (
                                        <a
                                            key={accepted.tid}
                                            href={`/taxa/${accepted.tid}`}
                                            className="italic underline"
                                        >
                                            {accepted.sciname} {accepted.author}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {!ambiguous && (
                            <DescriptionTabs descriptions={descriptions} />
                        )}

                        {!ambiguous && spp.length > 0 && (
                            <section
                                id="spp-wrapper"
                                className="mt-8 border-t border-dotted border-[#1e352f] pt-3"
                            >
                                <h2 className="mb-3 text-xl font-bold text-[#5fb021]">
                                    Species, subspecies and varieties
                                </h2>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {spp.map((subspecies) => {
                                        const subspeciesImage =
                                            subspecies.imagesBasis
                                                .HumanObservation[0] ??
                                            subspecies.imagesBasis
                                                .PreservedSpecimen[0];

                                        return (
                                            <a
                                                key={subspecies.tid}
                                                href={`/taxa/${subspecies.tid}`}
                                                className="rounded border border-[#d7e0d9] bg-white p-2 shadow-sm hover:bg-[#dfefd3]"
                                            >
                                                <h3 className="text-sm italic">
                                                    {subspecies.sciname}
                                                </h3>
                                                {subspeciesImage && (
                                                    <div className="mt-1 h-[104px] overflow-hidden rounded border border-[#d7e0d9] bg-white p-1">
                                                        <img
                                                            src={
                                                                subspeciesImage.thumbnailurl ??
                                                                subspeciesImage.url
                                                            }
                                                            alt=""
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>
                                                )}
                                                <div className="mt-1 h-[104px] overflow-hidden rounded border border-[#d7e0d9]">
                                                    <img
                                                        src={`/images/maps/${subspecies.tid}_sm.jpg`}
                                                        alt=""
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            </section>
                        )}

                        {!ambiguous &&
                            GALLERIES.map((gallery) => (
                                <TaxonImageGallery
                                    key={gallery.basis}
                                    title={gallery.title}
                                    images={imagesBasis[gallery.basis]}
                                    altPrefix={`${gallery.alt} ${sciname}`}
                                />
                            ))}
                    </div>

                    <aside className="min-w-0">
                        {!ambiguous && (
                            <>
                                <TaxonContextSection
                                    tid={tid}
                                    sciname={sciname}
                                    parentTid={parentTid}
                                    family={family}
                                    names={vernacular.names}
                                    origin={origin}
                                    synonyms={synonyms}
                                    moreInfo={moreInfo}
                                    sppCount={spp.length}
                                />
                                {!isChooser && (
                                    <section className="mb-6 print:hidden">
                                        <h2 className="mb-3 text-lg font-bold text-[#5fb021]">
                                            Distribution
                                        </h2>
                                        <a
                                            href={`https://oregonflora.org/collections/map/leafletmap.php?usethes=1&taxa=${tid}&gridSizeSetting=30`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="block border-t border-dotted border-[#1e352f] pt-2"
                                        >
                                            <img
                                                src={`/images/maps/${tid}.jpg`}
                                                alt={`Distribution of ${sciname}`}
                                                className="w-full"
                                            />
                                            <span className="mt-1 block text-right text-sm text-[#1e352f] underline">
                                                Click/tap to launch
                                            </span>
                                        </a>
                                    </section>
                                )}
                            </>
                        )}

                        <section className="border-t border-dotted border-[#1e352f] pt-2">
                            <h2 className="mb-3 text-lg font-bold text-[#5fb021]">
                                Web links
                            </h2>
                            <ul className="text-sm">
                                {webLinks.map((link) => (
                                    <li
                                        key={link.url}
                                        className="border-b border-dotted border-[#1e352f] py-1"
                                    >
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="font-bold text-[#5fb021] underline"
                                        >
                                            {link.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </aside>
                </div>
            </div>
        </>
    );
}

Show.layout = (page: ReactNode) => <SiteLayout>{page}</SiteLayout>;
