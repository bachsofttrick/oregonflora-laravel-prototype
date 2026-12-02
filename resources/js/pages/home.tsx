import { Head } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { SiteLayout } from '@/layouts/site-layout';
import type { HomeEventItem, HomeItem, HomePageProps } from '@/types/home';

type FeatureCard = {
    imageSrc: string;
    imageAlt: string;
    href: string;
    text: ReactNode;
    description: ReactNode;
};

type TutorialCard = {
    imageSrc: string;
    imageAlt: string;
    href: string;
    title: string;
    description: string;
};

const FEATURE_CARDS: FeatureCard[] = [
    {
        imageSrc: '/images/home/slide-choose.png',
        imageAlt: 'A garden planted with native Oregon plants',
        href: 'https://oregonflora.org/garden/index.php',
        text: (
            <>
                <strong>Choose</strong> the right plant for your garden or
                landscape.
            </>
        ),
        description: (
            <>
                In our <strong>Grow Natives</strong> resource.
            </>
        ),
    },
    {
        imageSrc: '/images/home/slide-identify.png',
        imageAlt: 'A map marking a plant observation',
        href: 'https://oregonflora.org/checklists/dynamicmap.php?interface=key',
        text: (
            <>
                <strong>Identify</strong> a plant you've seen in Oregon.
            </>
        ),
        description: (
            <>
                With our location-driven <strong>Identify Plants</strong> tool.
            </>
        ),
    },
    {
        imageSrc: '/images/home/slide-find.png',
        imageAlt: 'Distribution dots on a map of Oregon',
        href: 'https://oregonflora.org/collections/map/index.php',
        text: (
            <>
                <strong>Find</strong> where any Oregon vascular plant calls
                home.
            </>
        ),
        description: (
            <>
                With our powerful <strong>Mapping</strong> resource.
            </>
        ),
    },
    {
        imageSrc: '/images/home/slide-explore.png',
        imageAlt: 'Dried plant specimens in an herbarium',
        href: 'https://oregonflora.org/collections/search/index.php',
        text: (
            <>
                <strong>Explore</strong> the collections of the OSU Herbarium.
            </>
        ),
        description: (
            <>
                Explore <strong>OSU Herbarium</strong> plants, mosses, lichens,
                algae, and fungi.
            </>
        ),
    },
];

const TUTORIALS_URL = 'https://oregonflora.org/pages/tutorials.php';

const INTRO_TUTORIAL: TutorialCard = {
    imageSrc: '/images/home/intro_sm.jpg',
    imageAlt: 'An Introduction to Oregon Flora video',
    href: 'https://www.youtube.com/watch?v=iv5Yf4CApbw',
    title: 'An Introduction to Oregon Flora',
    description:
        'Get an overview of the powerful tools available on the website.',
};

const TUTORIAL_CARDS: TutorialCard[] = [
    {
        imageSrc: '/images/home/plant_profile_sm.jpg',
        imageAlt: 'Plant profile pages video',
        href: 'https://www.youtube.com/watch?v=fAiJa7HxyV8',
        title: 'Plant profile pages',
        description:
            'Comprehensive information, gathered in one location, for each of the ~4,700 vascular plants in the state!',
    },
    {
        imageSrc: '/images/home/mapping_sm.jpg',
        imageAlt: 'Mapping video',
        href: 'https://www.youtube.com/watch?v=stlBt_e7yds',
        title: 'Mapping',
        description:
            'Draw a shape on the interactive map to learn what plants occur there or enter plant names to see their distribution.',
    },
    {
        imageSrc: '/images/home/identify_sm.jpg',
        imageAlt: 'Identify Plants video',
        href: 'https://www.youtube.com/watch?v=op0LVJRBHto',
        title: 'Identify Plants',
        description:
            'Use the plant features you recognize! Mark your location on a map to get a list of species found there, then narrow the possibilities.',
    },
    {
        imageSrc: '/images/home/inventories_sm.jpg',
        imageAlt: 'Inventories video',
        href: 'https://www.youtube.com/watch?v=aAuE3nz_kVk',
        title: 'Inventories',
        description:
            'In-depth information about the plants of a defined place. Choose from thousands of lists.',
    },
    {
        imageSrc: '/images/home/natives.jpg',
        imageAlt: 'Grow Natives video',
        href: 'https://www.youtube.com/watch?v=z00wPbj_WOM',
        title: 'Grow Natives',
        description:
            'This section has information on almost 200 species of native plants that are ideal for your garden or landscape conditions.',
    },
];

function FeatureCard({ card }: { card: FeatureCard }) {
    return (
        <div className="rounded-lg bg-black/65 p-4">
            <p className="text-lg leading-snug">
                <a href={card.href} className="underline">
                    <img
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        className="float-left mr-4 h-[84px] w-[84px] rounded border border-neutral-500 bg-white p-1"
                    />
                </a>
                <a href={card.href} className="underline">
                    {card.text}
                </a>
            </p>
            <p className="clear-both text-sm leading-tight">
                <a href={card.href}>{card.description}</a>
            </p>
        </div>
    );
}

function TutorialVideoCard({ card }: { card: TutorialCard }) {
    return (
        <div className="flex gap-3 rounded-lg bg-black/65 p-2">
            <a href={card.href} className="shrink-0">
                <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    className="h-[90px] w-[150px] rounded-sm object-cover"
                />
            </a>
            <div className="border-l border-dotted border-white pl-3">
                <h3 className="text-lg leading-tight font-bold">
                    <a href={card.href} className="text-[#dfefd3]">
                        {card.title}
                    </a>
                </h3>
                <p className="text-sm leading-tight">{card.description}</p>
            </div>
        </div>
    );
}

function NewsEntries({ items }: { items: HomeItem[] }) {
    return (
        <div className="rounded-lg bg-black/65 p-6">
            {items.map((item, index) => (
                <article
                    key={item.id}
                    className={`pb-4 ${index > 0 ? 'mt-4 border-t border-dotted border-white pt-4' : ''}`}
                >
                    <h2 className="mb-2 text-xl leading-tight font-bold">
                        <span
                            dangerouslySetInnerHTML={{ __html: item.title }}
                        />
                    </h2>
                    <p className="text-lg leading-relaxed">
                        <span
                            dangerouslySetInnerHTML={{ __html: item.excerpt }}
                        />
                        ...{' '}
                        <a
                            href={`https://oregonflora.org/pages/news-events.php#${item.id}`}
                            className="font-medium text-[#5fb021] uppercase"
                        >
                            Read more
                        </a>
                    </p>
                </article>
            ))}
        </div>
    );
}

function EventEntries({ items }: { items: HomeEventItem[] }) {
    return (
        <div className="space-y-4">
            {items.map((item) => (
                <article
                    key={item.id}
                    className="flex overflow-hidden rounded-lg text-lg leading-relaxed"
                >
                    <div className="flex w-40 shrink-0 flex-col justify-center bg-[#efffe3] p-3 text-right font-semibold text-[#1e352f] uppercase">
                        <span dangerouslySetInnerHTML={{ __html: item.date }} />
                        <span className="normal-case">
                            <span
                                dangerouslySetInnerHTML={{ __html: item.time }}
                            />
                        </span>
                    </div>
                    <div className="flex-1 bg-black/65 p-3">
                        <p>
                            <strong
                                dangerouslySetInnerHTML={{ __html: item.title }}
                            />{' '}
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: item.content,
                                }}
                            />
                        </p>
                        <p className="italic">
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: item.location,
                                }}
                            />
                        </p>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default function Home({ news, event }: HomePageProps) {
    const [plantName, setPlantName] = useState('');

    function handleSearchSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
    }

    return (
        <SiteLayout>
            <Head title="Home" />
            <div
                className="bg-cover bg-center bg-no-repeat text-white"
                style={{ backgroundImage: "url('/images/home/home.jpg')" }}
            >
                <div className="bg-black/55">
                    <section className="mx-auto max-w-6xl px-6 pt-12 pb-16">
                        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
                            <span
                                aria-hidden="true"
                                className="absolute top-1/3 -left-10 hidden text-4xl lg:block"
                            >
                                &#8249;
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute top-1/3 -right-10 hidden text-4xl lg:block"
                            >
                                &#8250;
                            </span>
                            <div className="pt-6">
                                <h1 className="max-w-3xl text-4xl leading-tight font-bold lg:text-5xl lg:leading-[1.1]">
                                    Welcome to OregonFlora, your comprehensive
                                    guide to the vascular plants of Oregon
                                </h1>
                                <h2 className="mt-8 mb-3 text-3xl font-semibold">
                                    Get started right now:
                                </h2>
                                <form
                                    onSubmit={handleSearchSubmit}
                                    className="flex items-center gap-3"
                                >
                                    <label
                                        htmlFor="home-plant-search"
                                        className="sr-only"
                                    >
                                        Type a plant name here
                                    </label>
                                    <input
                                        id="home-plant-search"
                                        type="search"
                                        value={plantName}
                                        onChange={(changeEvent) =>
                                            setPlantName(
                                                changeEvent.target.value,
                                            )
                                        }
                                        placeholder="Type a plant name here"
                                        className="w-full max-w-md rounded-md border-4 border-[#5fb021] px-4 py-3 text-2xl text-[#5fb021] outline-none"
                                    />
                                    <button
                                        type="submit"
                                        aria-label="Search for a plant"
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-neutral-400 bg-neutral-600"
                                    >
                                        <span className="h-3 w-3 rounded-full bg-[#5fb021]" />
                                    </button>
                                </form>
                                <p className="mt-4 text-xl leading-relaxed">
                                    to access all its information,
                                    <br />
                                    including maps, images and more...
                                </p>
                                <p className="mt-8">
                                    <a
                                        href="https://www.youtube.com/watch?v=iv5Yf4CApbw"
                                        className="inline-block rounded-md bg-[#5fb021] px-5 py-3 text-lg font-medium text-white"
                                    >
                                        Or take an introductory tour of our site
                                    </a>
                                </p>
                            </div>
                            <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
                                {FEATURE_CARDS.map((card) => (
                                    <FeatureCard
                                        key={card.imageSrc}
                                        card={card}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto max-w-6xl px-6 pb-16">
                        <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
                            Oregon Flora News and Events
                        </h1>
                        <div className="grid gap-8 lg:grid-cols-2">
                            <NewsEntries items={news} />
                            <div>
                                <EventEntries items={event} />
                                <p className="mt-4">
                                    <a
                                        href="https://oregonflora.org/pages/news-events.php"
                                        className="inline-block rounded-md bg-[#5fb021] px-5 py-3 text-lg font-medium text-white"
                                    >
                                        See all news and events
                                    </a>
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto max-w-6xl px-6 pb-20">
                        <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
                            How to get the most out of our site
                        </h1>
                        <div className="grid gap-8 lg:grid-cols-2">
                            <div className="text-xl leading-relaxed">
                                <p className="mb-4">
                                    OregonFlora is made for land managers,
                                    gardeners, scientists, restorationists, and
                                    plant lovers of all ages. You'll find
                                    information about all the native and exotic
                                    plants of the state, ferns, conifers,
                                    grasses, herbs, and trees, that grow in the
                                    wild.
                                </p>
                                <p className="mb-6">
                                    We have joined forces with Symbiota to
                                    present our website as a Symbiota portal!
                                    Learn what OregonFlora can do for you in the
                                    overview below, explore our featured tools
                                    at right, or browse our full set of
                                    tutorials, as text or videos,{' '}
                                    <a
                                        href={TUTORIALS_URL}
                                        className="underline"
                                    >
                                        here
                                    </a>
                                    .
                                </p>
                                <TutorialVideoCard card={INTRO_TUTORIAL} />
                            </div>
                            <div>
                                <div className="space-y-3">
                                    {TUTORIAL_CARDS.map((card) => (
                                        <TutorialVideoCard
                                            key={card.imageSrc}
                                            card={card}
                                        />
                                    ))}
                                </div>
                                <p className="mt-5">
                                    <a
                                        href={TUTORIALS_URL}
                                        className="inline-block rounded-md bg-[#5fb021] px-5 py-3 text-lg font-medium text-white"
                                    >
                                        See the rest of our tutorials here
                                    </a>
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </SiteLayout>
    );
}
