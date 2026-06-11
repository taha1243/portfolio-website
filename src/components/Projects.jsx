import { useState } from 'react'
import { featured } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'

export default function Projects() {
    const [selected, setSelected] = useState(null)

    return (
        <section id="projects" className="mx-auto max-w-5xl px-7 py-24">
            <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                Featured Projects
            </h2>
            <p className="font-display mb-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Production systems, rebuilt in public.
            </p>
            <p className="mb-10 max-w-2xl text-sm text-muted">
                Public reconstructions of systems I shipped professionally — synthetic data,
                real architecture. Every card opens the full problem &amp; solution.
            </p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((p) => (
                    <ProjectCard key={p.id} project={p} onOpen={setSelected} />
                ))}
            </div>
            {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </section>
    )
}
