import { useState } from 'react'
import { wip } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'

export default function Wip() {
    const [selected, setSelected] = useState(null)

    return (
        <section id="wip" className="border-t border-edge/60 bg-surface/30">
            <div className="mx-auto max-w-5xl px-7 py-24">
                <h2 className="mb-2 flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-wip uppercase">
                    <span className="wip-dot size-2 rounded-full bg-wip" />
                    In Active Development
                </h2>
                <p className="font-display mb-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    What I'm building now.
                </p>
                <p className="mb-10 max-w-2xl text-sm text-muted">
                    Honest work-in-progress — labelled as such, building in public.
                </p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {wip.map((p) => (
                        <ProjectCard key={p.id} project={p} onOpen={setSelected} variant="wip" />
                    ))}
                </div>
                {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
            </div>
        </section>
    )
}
