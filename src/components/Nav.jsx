import logoMark from '../assets/logo-mark-dark.png'

const links = [
    { href: '#projects', label: 'Projects' },
    { href: '#wip', label: 'In Progress' },
    { href: '#stack', label: 'Stack' },
    { href: '#contact', label: 'Contact' },
]

export default function Nav() {
    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-edge/70 bg-bg/75 backdrop-blur-xl">
            <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-7">
                {/* The hero carries the full name on mobile; the monogram keeps
                    the nav from overflowing at narrow widths. */}
                <a
                    href="#top"
                    className="font-display flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap text-ink"
                >
                    <img src={logoMark} alt="" className="h-6 w-auto" />
                    <span className="sr-only sm:not-sr-only">Taha El Marzouki</span>
                </a>
                <div className="flex gap-4 sm:gap-8">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-sm whitespace-nowrap text-muted transition-colors hover:text-ink"
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    )
}
