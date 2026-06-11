import { stackGroups } from '../data/projects.js'

export default function Stack() {
    return (
        <section id="stack" className="border-t border-edge/60 bg-surface/30">
            <div className="mx-auto max-w-5xl px-7 py-24">
                <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    Stack
                </h2>
                <p className="font-display mb-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    The stack behind shipped systems.
                </p>
                <p className="mb-10 max-w-2xl text-sm leading-relaxed text-muted">
                    Production systems on Azure — document intelligence, LLM-powered
                    automation, enterprise analytics pipelines.
                </p>

                <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {stackGroups.map((group) => (
                        <div key={group.label}>
                            <h3 className="mb-3 text-xs font-semibold tracking-widest text-accent uppercase">
                                {group.label}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-edge bg-card/80 px-3.5 py-1.5 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:border-accent hover:text-accent"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-wrap gap-3">
                    <span className="rounded-full border border-metric/25 bg-metric-soft px-4 py-1.5 text-sm font-medium text-metric">
                        ✓ AZ-900 — Microsoft Azure Fundamentals
                    </span>
                    <span className="rounded-full border border-wip/25 bg-wip-soft px-4 py-1.5 text-sm font-medium text-wip">
                        ⏳ DP-700 — Microsoft Fabric Data Engineer (in progress)
                    </span>
                </div>
            </div>
        </section>
    )
}
