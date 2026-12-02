const footerNav = [
    { label: 'CONTACT', href: 'https://oregonflora.org/pages/contact.php' },
    {
        label: 'DISCLAIMER',
        href: 'https://oregonstate.edu/official-web-disclaimer',
    },
    { label: 'SITE MAP', href: 'https://oregonflora.org/sitemap.php' },
    { label: 'LOGIN', href: 'https://oregonflora.org/profile/index.php' },
];

export function SiteFooter() {
    return (
        <footer className="text-[#1e352f]">
            <div className="bg-[#5fb021] px-4 py-2 text-white">
                <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-5 gap-y-1 text-[11px] font-semibold tracking-[0.12em] uppercase">
                    {footerNav.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="whitespace-nowrap hover:text-white/80"
                        >
                            {item.label}
                        </a>
                    ))}
                    <span className="ml-auto tracking-normal normal-case">
                        All website content © 2026 OregonFlora unless otherwise
                        noted
                    </span>
                </div>
            </div>

            <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-8 md:grid-cols-3">
                <div>
                    <a
                        href="https://oregonflora.org/pages/donate.php"
                        className="inline-block rounded bg-gradient-to-b from-[#5fb021] to-[#468019] px-5 py-1.5 text-base font-semibold text-white"
                    >
                        Donate!
                    </a>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed">
                        OregonFlora is based at the{' '}
                        <a
                            href="https://bpp.oregonstate.edu/herbarium"
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                        >
                            OSU Herbarium
                        </a>{' '}
                        at Oregon State University. Our program is funded
                        through grants and contributions. We welcome your
                        support!
                    </p>
                </div>

                <div>
                    <a
                        href="https://oregonstate.edu/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img
                            src="/images/site/osu_horizontal_2c_o_over_b.png"
                            alt="OSU Logo"
                            className="h-10 w-auto"
                        />
                    </a>
                    <p className="mt-2 text-sm leading-relaxed">
                        <strong>OregonFlora</strong>
                        <br />
                        <a
                            href="https://bpp.oregonstate.edu/"
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Dept. Botany &amp; Plant Pathology
                        </a>
                        , OSU
                        <br />
                        2701 SW Campus Way, Corvallis, OR 97331
                        <br />
                        <a
                            href="mailto:info@oregonflora.org"
                            className="underline"
                        >
                            info@oregonflora.org
                        </a>
                    </p>
                </div>

                <div>
                    <a
                        href="https://symbiota.org/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img
                            src="/images/site/LogoSymbiotaPNG.png"
                            alt="Symbiota logo"
                            className="mb-2 w-40"
                        />
                    </a>
                    <p className="text-sm leading-relaxed">
                        OregonFlora is built on{' '}
                        <a
                            href="https://symbiota.org/"
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>Symbiota</strong>
                        </a>
                        , a collaborative, open source content management system
                        for curating specimen- and observation-based
                        biodiversity data. For more information about Symbiota,{' '}
                        <a
                            href="https://docs.symbiota.org/about/"
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>read the docs</strong>
                        </a>{' '}
                        or contact the{' '}
                        <a
                            href="https://symbiota.org/contact-the-support-hub/"
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>Symbiota Support Hub</strong>
                        </a>
                        .
                    </p>
                </div>
            </div>
        </footer>
    );
}
