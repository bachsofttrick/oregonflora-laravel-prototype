import { ArrowDown, ArrowUp, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { TaxonLink, TaxonProfile } from '@/types/taxon';

export function TaxonContextSection({
    tid,
    sciname,
    parentTid,
    family,
    names,
    origin,
    synonyms,
    moreInfo,
    sppCount,
}: {
    tid: number;
    sciname: string;
    parentTid: number | null;
    family: TaxonProfile['family'];
    names: string[];
    origin: string | null;
    synonyms: TaxonProfile['synonyms'];
    moreInfo: TaxonLink[];
    sppCount: number;
}) {
    const [showAllSynonyms, setShowAllSynonyms] = useState(false);
    const visibleSynonyms = showAllSynonyms ? synonyms : synonyms.slice(0, 3);

    return (
        <section className="mb-6">
            <h2 className="mb-3 text-lg font-bold text-[#5fb021]">Context</h2>
            <dl className="border-t border-dotted border-[#1e352f] text-sm">
                <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                    <dt className="font-semibold uppercase">Related</dt>
                    <dd className="text-right">
                        <a
                            href={`/taxa/${tid}`}
                            className="font-bold text-[#1e352f] italic"
                        >
                            {sciname}
                        </a>
                        {parentTid !== null && (
                            <a
                                href={`/taxa/${parentTid}`}
                                title="Go to parent taxon"
                                className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#5fb021] text-white"
                            >
                                <ArrowUp
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                />
                            </a>
                        )}
                        {sppCount > 0 && (
                            <a
                                href="#spp-wrapper"
                                title="Go to subspecies and varieties"
                                className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#5fb021] text-white"
                            >
                                <ArrowDown
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                />
                            </a>
                        )}
                    </dd>
                </div>
                {family && (
                    <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                        <dt className="font-semibold">Family</dt>
                        <dd className="text-right">
                            {family.tid !== null ? (
                                <a
                                    href={`/taxa/${family.tid}`}
                                    className="text-[#5fb021] italic underline"
                                >
                                    {family.family}
                                </a>
                            ) : (
                                <span className="italic">{family.family}</span>
                            )}
                        </dd>
                    </div>
                )}
                <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                    <dt className="font-semibold">Common Names</dt>
                    <dd className="text-right">
                        {names.length > 0 ? names.join(', ') : 'none'}
                    </dd>
                </div>
                {synonyms.length > 0 && (
                    <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                        <dt className="font-semibold">Synonyms</dt>
                        <dd className="text-right">
                            {visibleSynonyms.map((synonym) => (
                                <a
                                    key={synonym.tid}
                                    href={`/taxa/${synonym.tid}`}
                                    className="block text-[#5fb021] italic underline"
                                >
                                    {synonym.sciname} {synonym.author}
                                </a>
                            ))}
                            {synonyms.length > 3 && (
                                <button
                                    type="button"
                                    aria-label={
                                        showAllSynonyms
                                            ? 'Show fewer synonyms'
                                            : 'Show all synonyms'
                                    }
                                    aria-expanded={showAllSynonyms}
                                    onClick={() =>
                                        setShowAllSynonyms(!showAllSynonyms)
                                    }
                                    className="mx-auto block text-[#5fb021]"
                                >
                                    {showAllSynonyms ? (
                                        <ChevronUp
                                            className="h-6 w-6"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <ChevronDown
                                            className="h-6 w-6"
                                            aria-hidden="true"
                                        />
                                    )}
                                </button>
                            )}
                        </dd>
                    </div>
                )}
                {origin && (
                    <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                        <dt className="font-semibold">Origin</dt>
                        <dd className="text-right">{origin}</dd>
                    </div>
                )}
                {moreInfo.length > 0 && (
                    <div className="flex justify-between gap-3 border-b border-dotted border-[#1e352f] py-2">
                        <dt className="font-semibold">More info</dt>
                        <dd className="space-y-1">
                            {moreInfo.map((item) => (
                                <a
                                    key={item.title}
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-block rounded bg-gradient-to-b from-[#5fb021] to-[#468019] px-3 py-1 text-xs font-semibold text-white"
                                >
                                    {item.title}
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
