import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

type TaxonSuggestion = {
    text: string;
    taxonId: number | null;
    tidaccepted: number;
    rankId: number;
};

type PlantSearchProps = {
    id: string;
    placeholder: string;
    variant: 'header' | 'home';
};

export function PlantSearch({ id, placeholder, variant }: PlantSearchProps) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<TaxonSuggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (query.trim().length < 2) {
            setSuggestions([]);

            return;
        }

        const timer = window.setTimeout(() => {
            fetch(`/taxa/suggestions?q=${encodeURIComponent(query)}`)
                .then((response) =>
                    response.ok ? response.json() : Promise.resolve([]),
                )
                .then((data: TaxonSuggestion[]) => setSuggestions(data))
                .catch(() => setSuggestions([]));
        }, 300);

        return () => window.clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        function handleOutsideClick(event: MouseEvent): void {
            if (!wrapperRef.current?.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        }

        document.addEventListener('mousedown', handleOutsideClick);

        return () =>
            document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    function openTaxon(suggestion: TaxonSuggestion): void {
        setShowSuggestions(false);
        setSuggestions([]);

        if (suggestion.taxonId === null) {
            runTextSearch();

            return;
        }

        router.visit(`/taxa/${suggestion.taxonId}`);
    }

    function runTextSearch(): void {
        setShowSuggestions(false);
        window.location.assign(
            `https://oregonflora.org/taxa/search.php?search=${encodeURIComponent(query)}`,
        );
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();

        if (suggestions.length > 0 && suggestions[0].taxonId !== null) {
            openTaxon(suggestions[0]);

            return;
        }

        runTextSearch();
    }

    const isHome = variant === 'home';

    return (
        <form onSubmit={handleSubmit} role="search" className="relative">
            <div
                ref={wrapperRef}
                className={
                    isHome
                        ? 'relative w-full max-w-md'
                        : 'relative w-[180px] sm:w-[260px] lg:w-[330px]'
                }
            >
                <input
                    id={id}
                    name="search"
                    type="text"
                    autoComplete="off"
                    value={query}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    className={
                        isHome
                            ? 'w-full rounded-md border-4 border-[#5fb021] bg-white px-4 py-3 pr-12 text-2xl text-[#5fb021] outline-none placeholder:text-[#5fb021]'
                            : 'h-9 w-[180px] rounded border-2 border-[#5fb021] bg-white pr-9 pl-3 text-sm text-[#5fb021] outline-none placeholder:text-[#999] sm:w-[260px] lg:h-10 lg:w-[330px]'
                    }
                />

                {query.length > 0 && (
                    <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => {
                            setQuery('');
                            setSuggestions([]);
                        }}
                        className={
                            isHome
                                ? 'absolute top-4 right-14 text-2xl leading-none text-[#5fb021]'
                                : 'absolute top-1/2 right-9 -translate-y-1/2 text-base leading-none text-[#5fb021]'
                        }
                    >
                        &#10006;
                    </button>
                )}

                <button
                    type="submit"
                    aria-label="Search"
                    className={
                        isHome
                            ? 'absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-neutral-400 bg-neutral-600'
                            : 'absolute top-1/2 right-2 -translate-y-1/2'
                    }
                >
                    {isHome ? (
                        <span className="h-3 w-3 rounded-full bg-[#5fb021]" />
                    ) : (
                        <img
                            src="/images/site/search-icon-2x.png"
                            alt=""
                            className="h-5 w-5"
                        />
                    )}
                </button>

                {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute top-full left-0 z-40 mt-1 w-full max-w-md rounded border border-[#d7e0d9] bg-white py-1 text-left shadow-lg">
                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion.text}
                                type="button"
                                onClick={() => openTaxon(suggestion)}
                                className="block w-full px-3 py-1.5 text-left text-sm text-[#1e352f] hover:bg-[#efffe3] hover:underline"
                            >
                                {suggestion.text}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </form>
    );
}
