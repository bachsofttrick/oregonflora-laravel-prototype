import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div
            className="min-h-screen bg-white font-site text-[#1e352f]"
            style={{ colorScheme: 'light' }}
        >
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
        </div>
    );
}
