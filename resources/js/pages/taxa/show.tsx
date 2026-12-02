import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { SiteLayout } from '@/layouts/site-layout';
import type {
    ImageBasis,
    TaxonDescription,
    TaxonImage,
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
        <section className="mt-8">
            <div
                role="tablist"
                aria-label="Descriptions"
                className="flex flex-wrap gap-1 border-b border-[#d7e0d9]"
            >
                {descriptions.map((description, index) => (
                    <button
                        key={description.caption}
                        type="button"
                        role="tab"
                        aria-selected={index === active}
                        onClick={() => setActive(index)}
                        className={`border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
                            index === active
                                ? 'border-[#1e352f] text-[#1e352f]'
                                : 'border-transparent text-[#5a6b61] hover:text-[#1e352f]'
                        }`}
                    >
                        {description.caption}
                    </button>
                ))}
            </div>
            <div role="tabpanel" className="pt-4">
                <h2 className="text-xl italic">{current.caption}</h2>
                {current.source && (
                    <div className="mt-1 text-sm text-[#5a6b61]">
                        [
                        {current.url ? (
                            <a
                                href={current.url}
                                target="_blank"
                                rel="noreferrer"
                                className="underline hover:text-[#1e352f]"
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
                <div className="mt-4 space-y-3 leading-relaxed">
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

function Lightbox({
    images,
    index,
    title,
    onClose,
    onNavigate,
}: {
    images: TaxonImage[];
    index: number;
    title: string;
    onClose: () => void;
    onNavigate: (index: number) => void;
}) {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const image = images[index];

    if (!image) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image ${index + 1}`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/85 p-4 print:hidden"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 rounded border border-white/40 px-3 py-1 text-sm text-white hover:bg-white/10"
            >
                Close
            </button>
            <img
                src={image.url}
                alt={`${title} ${index + 1}`}
                className="max-h-[78vh] max-w-full object-contain"
                onClick={(event) => event.stopPropagation()}
            />
            <div
                className="flex max-w-3xl flex-wrap items-center justify-center gap-2 text-sm text-white"
                onClick={(event) => event.stopPropagation()}
            >
                {image.copyrightHolder && <span>{image.copyrightHolder}</span>}
                {image.fulldate && <span>{image.fulldate}</span>}
                {image.licenseUrl ? (
                    <a
                        href={image.licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                    >
                        {image.licenseLabel || 'License'}
                    </a>
                ) : (
                    image.licenseLabel && <span>{image.licenseLabel}</span>
                )}
            </div>
            {images.length > 1 && (
                <div
                    className="flex gap-2"
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                        type="button"
                        onClick={() =>
                            onNavigate(
                                (index - 1 + images.length) % images.length,
                            )
                        }
                        className="rounded border border-white/40 px-3 py-1 text-sm text-white hover:bg-white/10"
                    >
                        Previous
                    </button>
                    <span className="px-2 text-sm text-white">
                        {index + 1} / {images.length}
                    </span>
                    <button
                        type="button"
                        onClick={() => onNavigate((index + 1) % images.length)}
                        className="rounded border border-white/40 px-3 py-1 text-sm text-white hover:bg-white/10"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

function ImageGallery({
    title,
    images,
    altPrefix,
}: {
    title: string;
    images: TaxonImage[];
    altPrefix: string;
}) {
    const [selected, setSelected] = useState<number | null>(null);
    const [expanded, setExpanded] = useState(false);

    if (images.length === 0) {
        return null;
    }

    const visible = expanded ? images : images.slice(0, 5);

    return (
        <section className="mt-8 print:hidden">
            <h2 className="mb-3 text-xl font-semibold text-[#1e352f]">
                {title}{' '}
                <span className="text-sm font-normal text-[#5a6b61]">
                    ({images.length})
                </span>
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {visible.map((image, index) => (
                    <button
                        key={image.imgid}
                        type="button"
                        onClick={() => setSelected(index)}
                        className="overflow-hidden rounded border border-[#d7e0d9] bg-[#f2f5f2] transition hover:border-[#1e352f]"
                    >
                        <img
                            src={image.url}
                            alt={`${altPrefix} ${index + 1}`}
                            loading="lazy"
                            className="h-24 w-full object-cover"
                        />
                    </button>
                ))}
            </div>
            {!expanded && images.length > 5 && (
                <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="mt-3 text-sm font-semibold text-[#1e352f] underline"
                >
                    Show all {images.length} images
                </button>
            )}
            {selected !== null && (
                <Lightbox
                    images={images}
                    index={selected}
                    title={`${altPrefix} ${title}`}
                    onClose={() => setSelected(null)}
                    onNavigate={setSelected}
                />
            )}
        </section>
    );
}

function ContextSection({
    tid,
    sciname,
    parentTid,
    family,
    names,
    origin,
    synonyms,
}: {
    tid: number;
    sciname: string;
    parentTid: number | null;
    family: TaxonProfile['family'];
    names: string[];
    origin: string | null;
    synonyms: TaxonProfile['synonyms'];
}) {
    return (
        <section className="mb-6">
            <h2 className="mb-3 text-lg font-bold text-[#1e352f]">Context</h2>
            <dl className="divide-y divide-dashed divide-[#d7e0d9] text-sm">
                <div className="flex justify-between gap-3 py-2">
                    <dt className="font-semibold">Related</dt>
                    <dd className="text-right">
                        <span className="italic">{sciname}</span>
                        {parentTid !== null && (
                            <a
                                href={`/taxa/${parentTid}`}
                                className="ml-2 text-[#1e352f] underline"
                                title="Go to parent taxon"
                            >
                                ↑
                            </a>
                        )}
                    </dd>
                </div>
                {family && (
                    <div className="flex justify-between gap-3 py-2">
                        <dt className="font-semibold">Family</dt>
                        <dd className="text-right">
                            {family.tid !== null ? (
                                <a
                                    href={`/taxa/${family.tid}`}
                                    className="text-[#1e352f] italic underline"
                                >
                                    {family.family}
                                </a>
                            ) : (
                                <span className="italic">{family.family}</span>
                            )}
                        </dd>
                    </div>
                )}
                <div className="flex justify-between gap-3 py-2">
                    <dt className="font-semibold">Common Names</dt>
                    <dd className="text-right">
                        {names.length > 0 ? names.join(', ') : 'none'}
                    </dd>
                </div>
                {origin && (
                    <div className="flex justify-between gap-3 py-2">
                        <dt className="font-semibold">Origin</dt>
                        <dd className="text-right">{origin}</dd>
                    </div>
                )}
                {synonyms.length > 0 && (
                    <div className="flex justify-between gap-3 py-2">
                        <dt className="font-semibold">Synonyms</dt>
                        <dd className="text-right">
                            {synonyms.map((synonym) => (
                                <a
                                    key={synonym.tid}
                                    href={`/taxa/${synonym.tid}`}
                                    className="block text-[#1e352f] italic underline"
                                >
                                    {synonym.sciname} {synonym.author}
                                </a>
                            ))}
                        </dd>
                    </div>
                )}
            </dl>
            <span className="sr-only">Taxon id {tid}</span>
        </section>
    );
}

export default function Show({
    tid,
    sciname,
    author,
    parentTid,
    vernacular,
    family,
    origin,
    descriptions,
    imagesBasis,
    taxalinks,
    synonyms,
    acceptedSynonyms,
    spp,
}: TaxonProfile) {
    const title = `${sciname} ${author}`.trim();
    const commonName = vernacular.names[0] ?? vernacular.basename;
    const primaryImage =
        imagesBasis.HumanObservation[0] ??
        imagesBasis.PreservedSpecimen[0] ??
        null;
    const ambiguous = acceptedSynonyms.length > 0;
    const webLinks = [
        ...taxalinks.filter((link) => !/ipni|usda/i.test(link.title)),
        {
            title: 'IPNI',
            url: `https://www.ipni.org/search?q=${encodeURIComponent(sciname)}`,
        },
        { title: 'USDA PLANTS Database', url: 'https://plants.usda.gov/' },
    ];

    return (
        <>
            <Head title={title} />
            <div className="mx-auto max-w-7xl px-4 py-6 print:px-0">
                <div className="hidden text-sm print:block">
                    {title}
                    <br />
                    {typeof window === 'undefined' ? '' : window.location.href}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold">
                            <span className="italic">{sciname}</span> {author}
                        </h1>
                        <h2 className="mt-2 text-2xl text-[#3f5a4d] italic">
                            {commonName}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="rounded bg-[#1e352f] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2d4d44] print:hidden"
                    >
                        Print page
                    </button>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,1.35fr)]">
                    <div className="min-w-0">
                        {primaryImage && (
                            <figure className="print:hidden">
                                <img
                                    src={primaryImage.url}
                                    alt={sciname}
                                    className="max-h-96 w-full rounded object-cover"
                                />
                                {primaryImage.copyrightHolder && (
                                    <figcaption className="mt-1 text-sm text-[#5a6b61]">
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
                            <section className="mt-8">
                                <h2 className="text-xl font-semibold text-[#1e352f]">
                                    Subspecies and varieties
                                </h2>
                                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                    {spp.map((subspecies) => (
                                        <a
                                            key={subspecies.tid}
                                            href={`/taxa/${subspecies.tid}`}
                                            className="rounded border border-[#d7e0d9] p-3 hover:border-[#1e352f]"
                                        >
                                            <span className="italic">
                                                {subspecies.sciname}
                                            </span>{' '}
                                            {subspecies.author}
                                        </a>
                                    ))}
                                </div>
                            </section>
                        )}

                        {!ambiguous &&
                            GALLERIES.map((gallery) => (
                                <ImageGallery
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
                                <ContextSection
                                    tid={tid}
                                    sciname={sciname}
                                    parentTid={parentTid}
                                    family={family}
                                    names={vernacular.names}
                                    origin={origin}
                                    synonyms={synonyms}
                                />
                                <section className="mb-6 print:hidden">
                                    <h2 className="mb-3 text-lg font-bold text-[#1e352f]">
                                        Distribution
                                    </h2>
                                    <a
                                        href={`https://oregonflora.org/collections/map/leafletmap.php?usethes=1&taxa=${tid}&gridSizeSetting=30`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block"
                                    >
                                        <img
                                            src={`/images/taxa/maps/${tid}.jpg`}
                                            alt={`Distribution of ${sciname}`}
                                            className="w-full border border-[#d7e0d9]"
                                        />
                                        <span className="mt-1 block text-right text-sm text-[#1e352f] underline">
                                            Click/tap to launch
                                        </span>
                                    </a>
                                </section>
                            </>
                        )}

                        <section>
                            <h2 className="mb-3 text-lg font-bold text-[#1e352f]">
                                Web links
                            </h2>
                            <ul className="space-y-1 text-sm">
                                {webLinks.map((link) => (
                                    <li key={link.url}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-[#1e352f] underline"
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
