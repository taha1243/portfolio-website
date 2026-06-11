import { links, cv } from '../data/projects.js'

export default function Contact() {
    return (
        <section id="contact" className="border-t border-edge/60">
            <div className="mx-auto max-w-5xl px-7 py-24">
                <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Contact
                </h2>
                <p className="font-display mb-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    Open to AI &amp; Data Engineer roles and interesting projects.
                </p>
                <p className="mb-10 text-sm text-muted">Based in Morocco · remote-friendly</p>

                <div className="flex flex-wrap items-center gap-3">
                    <a
                        href={`mailto:${links.email}`}
                        className="rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent/85"
                    >
                        {links.email}
                    </a>
                    {cv.en && (
                        <a
                            href={cv.en}
                            download
                            className="rounded-lg border border-edge bg-card/60 px-6 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                            CV (EN) ↓
                        </a>
                    )}
                    {cv.fr && (
                        <a
                            href={cv.fr}
                            download
                            className="rounded-lg border border-edge bg-card/60 px-6 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                            CV (FR) ↓
                        </a>
                    )}
                </div>

                <div className="mt-8 flex flex-wrap gap-9">
                    <a
                        href={links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent transition-opacity hover:opacity-70"
                    >
                        GitHub →
                    </a>
                    <a
                        href={links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent transition-opacity hover:opacity-70"
                    >
                        LinkedIn →
                    </a>
                </div>
            </div>
        </section>
    )
}
