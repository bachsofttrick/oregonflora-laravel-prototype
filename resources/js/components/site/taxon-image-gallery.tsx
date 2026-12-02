import { ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TaxonImage } from '@/types/taxon';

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

export function TaxonImageGallery({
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
        <section className="mt-8 border-t border-dotted border-[#1e352f] pt-3 print:hidden">
            <h2 className="mb-3 text-xl font-bold text-[#5fb021]">
                {title}{' '}
                <span className="text-sm font-normal text-[#1e352f]">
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
                            className="h-[104px] w-full object-cover"
                        />
                    </button>
                ))}
            </div>
            {images.length > 5 && (
                <button
                    type="button"
                    aria-label={expanded ? 'Collapse images' : 'Expand images'}
                    aria-expanded={expanded}
                    onClick={() => setExpanded(!expanded)}
                    className="mt-3 flex w-full justify-center text-[#5fb021]"
                >
                    {expanded ? (
                        <ChevronUp className="h-7 w-7" aria-hidden="true" />
                    ) : (
                        <ChevronDown className="h-7 w-7" aria-hidden="true" />
                    )}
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
