import { Link } from '@inertiajs/react';

const primaryNav = [
    {
        label: 'EXPLORE',
        href: 'https://oregonflora.org/collections/map/index.php',
    },
    { label: 'RESOURCES', href: 'https://oregonflora.org/pages/tutorials.php' },
    {
        label: 'PUBLICATIONS',
        href: 'https://oregonflora.org/pages/flora-of-oregon.php',
    },
    { label: 'ABOUT', href: 'https://oregonflora.org/pages/mission.php' },
    { label: 'CONTRIBUTE', href: 'https://oregonflora.org/pages/donate.php' },
];

const accountNav = [
    { label: 'CONTACT', href: 'https://oregonflora.org/pages/contact.php' },
    { label: 'DONATE', href: 'https://oregonflora.org/pages/donate.php' },
    { label: 'LOGIN', href: 'https://oregonflora.org/profile/index.php' },
];

export function SiteHeader() {
    return (
        <header className="site-header relative z-30 text-white">
            <div className="relative mx-auto flex h-[62px] max-w-[1100px] items-center px-4 lg:h-[100px] lg:items-end lg:px-3 lg:pb-3">
                <Link
                    href="/"
                    className="absolute top-1 left-3 z-10 lg:top-0 lg:-left-1.5"
                    aria-label="OregonFlora home"
                >
                    <img
                        src="/images/site/oregonflora-logo-sm2.png"
                        alt="OregonFlora"
                        className="h-[46px] w-auto lg:hidden"
                    />
                    <img
                        src="/images/site/oregonflora-logo2.png"
                        alt="OregonFlora"
                        className="hidden h-[122px] w-[87px] lg:block"
                    />
                </Link>

                <nav
                    aria-label="Primary"
                    className="hidden pl-[100px] lg:block"
                >
                    <ul className="flex items-center gap-5 text-[13px] font-semibold tracking-[0.12em]">
                        {primaryNav.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className="whitespace-nowrap [text-shadow:0_0_3px_#1e352f] hover:text-white/80"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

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

                    <form
                        action="https://oregonflora.org/taxa/search.php"
                        method="get"
                        role="search"
                    >
                        <div className="relative">
                            <input
                                type="search"
                                name="search"
                                placeholder="Search all plants"
                                aria-label="Search all plants"
                                className="h-9 w-[180px] rounded border-2 border-[#5fb021] bg-white pr-9 pl-3 text-sm text-[#5fb021] outline-none placeholder:text-[#999] sm:w-[260px] lg:h-10 lg:w-[330px]"
                            />
                            <button
                                type="submit"
                                aria-label="Search"
                                className="absolute top-1/2 right-2 -translate-y-1/2"
                            >
                                <img
                                    src="/images/site/search-icon-2x.png"
                                    alt=""
                                    className="h-5 w-5"
                                />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </header>
    );
}
