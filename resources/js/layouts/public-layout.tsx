import { Link, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { socials } from '@/lib/socials';

const links = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/hobbies', label: 'Hobbies' },

];

export default function PublicLayout({ children }: PropsWithChildren) {
    const { url } = usePage();

    const isActive = (href: string) => (href === '/' ? url === '/' : url.startsWith(href));

    return (
        <div className="flex min-h-screen flex-col">
            <header className="border-b">
                <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <Link href="/" className="text-lg font-bold">
                        Portfolio
                    </Link>

                    <ul className="flex gap-6 text-sm">
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={isActive(link.href) ? 'font-semibold' : 'text-muted-foreground hover:text-foreground'}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            <div className="flex-1">{children}</div>

            <footer className="border-t">
                <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} · Built with Laravel &amp; React</p>

                    <ul className="flex flex-wrap gap-4">
                        {socials.map((social) => (
                            <li key={social.label}>
                                {social.href ? (
                                    <a
                                        href={social.href}
                                        target={social.href.startsWith('http') ? '_blank' : undefined}
                                        rel="noreferrer"
                                        className="hover:text-foreground"
                                    >
                                        {social.label}
                                    </a>
                                ) : (
                                    <span>
                                        {social.label}: {social.text}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </footer>
        </div>
    );
}