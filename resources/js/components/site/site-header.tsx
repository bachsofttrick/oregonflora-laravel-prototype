import { Link } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PlantSearch } from '@/components/site/plant-search';

type NavItem = { label: string; href: string };

type NavDropdown = {
    title: string;
    children: NavItem[];
};

const navigation: NavDropdown[] = [
    {
        title: 'EXPLORE',
        children: [
            {
                label: 'Mapping',
                href: 'https://oregonflora.org/collections/map/index.php',
            },
            {
                label: 'Identify Plants',
                href: 'https://oregonflora.org/checklists/dynamicmap.php?interface=key',
            },
            {
                label: 'Inventories',
                href: 'https://oregonflora.org/projects/index.php',
            },
            {
                label: 'OSU Herbarium',
                href: 'https://oregonflora.org/collections/search/index.php',
            },
            {
                label: 'Grow Natives',
                href: 'https://oregonflora.org/garden/index.php',
            },
            {
                label: 'Rare Plants',
                href: 'https://oregonflora.org/pages/rare-plant-guide.php',
            },
            {
                label: 'Taxonomic Tree',
                href: 'https://oregonflora.org/taxa/taxonomy/taxonomydisplay.php',
            },
        ],
    },
    {
        title: 'RESOURCES',
        children: [
            {
                label: 'Tutorials and Tips',
                href: 'https://oregonflora.org/pages/tutorials.php',
            },
            {
                label: 'News and Events',
                href: 'https://oregonflora.org/pages/news-events.php',
            },
            { label: 'Links', href: 'https://oregonflora.org/pages/links.php' },
        ],
    },
    {
        title: 'PUBLICATIONS',
        children: [
            {
                label: 'Flora of Oregon',
                href: 'https://oregonflora.org/pages/flora-of-oregon.php',
            },
            {
                label: 'Taxonomic Checklist',
                href: 'https://oregonflora.org/pages/taxonomic-checklist.php',
            },
            {
                label: 'Rare Plant Factsheets',
                href: 'https://oregonflora.org/pages/rare-plant-factsheets.php',
            },
            {
                label: 'Newsletters',
                href: 'https://oregonflora.org/newsletters/index.php',
            },
        ],
    },
    {
        title: 'ABOUT',
        children: [
            {
                label: 'Mission and History',
                href: 'https://oregonflora.org/pages/mission.php',
            },
            {
                label: 'Contact Info',
                href: 'https://oregonflora.org/pages/contact.php',
            },
            {
                label: 'Partners',
                href: 'https://oregonflora.org/pages/project-participants.php',
            },
        ],
    },
    {
        title: 'CONTRIBUTE',
        children: [
            {
                label: 'Donate',
                href: 'https://oregonflora.org/pages/donate.php',
            },
            {
                label: 'Volunteer',
                href: 'https://oregonflora.org/pages/volunteer.php',
            },
            {
                label: 'OregonFlora Store',
                href: 'https://oregonflora.org/pages/store.php',
            },
        ],
    },
];

const accountNav = [
    { label: 'CONTACT', href: 'https://oregonflora.org/pages/contact.php' },
    { label: 'DONATE', href: 'https://oregonflora.org/pages/donate.php' },
    { label: 'LOGIN', href: 'https://oregonflora.org/profile/index.php' },
];

function NavDropdownMenu({ item }: { item: NavDropdown }) {
    const [open, setOpen] = useState(false);

    return (
        <li
            className="relative"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpen(false);
                }
            }}
        >
            <button
                type="button"
                aria-label={item.title}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="whitespace-nowrap [text-shadow:0_0_3px_#1e352f] hover:text-white/80"
            >
                {item.title}
            </button>

            {open && (
                <ul className="absolute top-full left-0 z-50 min-w-[190px] border border-[#d7e0d9] bg-white py-1 text-left text-[13px] tracking-normal text-[#1e352f] shadow-lg [text-shadow:none]">
                    {item.children.map((child) => (
                        <li key={child.label}>
                            <a
                                href={child.href}
                                className="block px-3 py-1.5 whitespace-nowrap hover:bg-[#efffe3] hover:underline"
                            >
                                {child.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}

export function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        function handleScroll(): void {
            setScrolled(window.scrollY > 40);
        }

        handleScroll();
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="site-header sticky top-0 z-40 text-white">
            <div
                className="relative mx-auto flex max-w-[1100px] items-center px-4 transition-[height] duration-200 lg:items-end lg:px-3 lg:pb-3"
                style={{ height: scrolled ? 60 : 100 }}
            >
                <Link
                    href="/"
                    className="absolute top-0 left-3 z-10 lg:-left-1.5"
                    aria-label="OregonFlora home"
                >
                    <img
                        src="/images/site/oregonflora-logo-sm2.png"
                        alt="OregonFlora"
                        className={`h-[50px] w-auto lg:hidden ${scrolled ? '' : ''}`}
                    />
                    <img
                        src="/images/site/oregonflora-logo2.png"
                        alt="OregonFlora"
                        className="hidden h-[122px] w-[87px] lg:block"
                        style={{ opacity: scrolled ? 0 : 1 }}
                    />
                    <img
                        src="/images/site/oregonflora-logo-sm2.png"
                        alt=""
                        className="absolute top-3 left-0 hidden h-[50px] w-auto lg:block"
                        style={{ opacity: scrolled ? 1 : 0 }}
                    />
                </Link>

                <nav
                    aria-label="Primary"
                    className="hidden pl-[100px] lg:block"
                >
                    <ul className="flex items-center gap-5 text-[13px] font-semibold tracking-[0.12em]">
                        {navigation.map((item) => (
                            <NavDropdownMenu key={item.title} item={item} />
                        ))}
                    </ul>
                </nav>

                <button
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={mobileMenuOpen}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="ml-[60px] lg:hidden"
                >
                    <Menu className="h-6 w-6" aria-hidden="true" />
                </button>

                <div className="ml-auto flex flex-col items-end gap-1.5">
                    <div className="hidden items-center gap-4 text-[11px] font-semibold tracking-[0.15em] lg:flex">
                        {accountNav.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="whitespace-nowrap [text-shadow:0_0_3px_#1e352f] hover:text-white/80"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <PlantSearch
                        id="site-plant-search"
                        placeholder="Search all plants"
                        variant="header"
                    />
                </div>
            </div>

            {mobileMenuOpen && (
                <nav
                    aria-label="Mobile primary"
                    className="bg-[#1e352f] px-4 py-3 lg:hidden"
                >
                    <ul className="space-y-2 text-sm">
                        {navigation.flatMap((item) => [
                            <li
                                key={item.title}
                                className="font-semibold tracking-wider"
                            >
                                {item.title}
                            </li>,
                            ...item.children.map((child) => (
                                <li key={child.label} className="pl-3">
                                    <a href={child.href}>{child.label}</a>
                                </li>
                            )),
                        ])}
                        {accountNav.map((item) => (
                            <li
                                key={item.label}
                                className="font-semibold tracking-wider"
                            >
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}
