import { links } from '../data/projects.js'
import portrait from '../assets/taha.jpg'

export default function Hero() {
    return (
        <section id="top" className="mx-auto max-w-5xl px-7 pt-40 pb-20 sm:pt-48 sm:pb-24">
            <div className="flex flex-col-reverse items-start gap-12 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
                <div className="max-w-2xl">
                    <p className="rise-in rise-in-1 mb-4 text-[0.8rem] font-semibold tracking-[0.14em] text-accent uppercase">
                        AI &amp; Data Engineer · Morocco
                    </p>
                    <h1 className="rise-in rise-in-2 font-display text-5xl leading-[1.05] font-bold tracking-tight text-ink sm:text-7xl">
                        Taha El Marzouki
                    </h1>
                    <p className="rise-in rise-in-2 font-display mt-5 max-w-2xl text-xl leading-snug font-semibold text-ink/90 sm:text-2xl">
                        I build AI systems that automate enterprise workflows.
                    </p>
                    <p className="rise-in rise-in-3 mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                        From messy Excel and PDF documents to production APIs and analytics
                        platforms on Azure — document intelligence, LLM-powered automation,
                        and lakehouse pipelines that business teams actually use.
                    </p>
                    <div className="rise-in rise-in-4 mt-9 flex flex-wrap gap-3">
                        <a
                            href={links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent/85"
                        >
                            GitHub
                        </a>
                        <a
                            href={links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-edge bg-card/60 px-6 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                            LinkedIn
                        </a>
                        <a
                            href={`mailto:${links.email}`}
                            className="rounded-lg border border-edge bg-card/60 px-6 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        >
                            Email
                        </a>
                    </div>
                </div>

                {/* Portrait — gradient ring in the pipeline colors, cool-tint
                    vignette so the photo's light studio background sits
                    comfortably on the dark theme. */}
                <div className="rise-in rise-in-2 shrink-0">
                    <div className="portrait-ring rounded-full p-[3px]">
                        <div className="relative size-40 overflow-hidden rounded-full sm:size-52">
                            <img
                                src={portrait}
                                alt="Taha El Marzouki"
                                width="768"
                                height="1024"
                                fetchPriority="high"
                                className="size-full object-cover object-[50%_30%]"
                            />
                            <div className="portrait-tint pointer-events-none absolute inset-0 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Pipeline legend — ties the background animation to the story */}
            <div className="rise-in rise-in-4 mt-12 flex flex-wrap items-center gap-3 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-[#8a8ab0]" /> raw documents
                </span>
                <span aria-hidden="true">→</span>
                <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-accent" /> AI processing
                </span>
                <span aria-hidden="true">→</span>
                <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-metric" /> decisions
                </span>
            </div>
        </section>
    )
}
