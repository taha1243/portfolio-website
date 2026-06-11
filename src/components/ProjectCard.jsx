import { useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

/*
 * 3D tilt card: pointer-tracked perspective rotation with a glare
 * highlight, depth-layered content via translateZ. Mouse-only —
 * touch devices and reduced-motion users get a plain card.
 * The whole card opens the project detail dialog; the ↗ link goes
 * straight to GitHub.
 */
export default function ProjectCard({ project, onOpen, variant = 'featured' }) {
    const ref = useRef(null)
    const frame = useRef(0)
    const reducedMotion = useReducedMotion()

    const handleMove = (e) => {
        if (reducedMotion || e.pointerType !== 'mouse') return
        const el = ref.current
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
            el.classList.add('is-tilting')
            el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`
            el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`)
            el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`)
        })
    }

    const handleLeave = () => {
        cancelAnimationFrame(frame.current)
        const el = ref.current
        el.classList.remove('is-tilting')
        el.style.transform = ''
    }

    const isWip = variant === 'wip'

    return (
        <article
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            onClick={() => onOpen(project)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onOpen(project)
                }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${project.name} — view details`}
            className={`tilt-card group relative flex cursor-pointer flex-col gap-3.5 rounded-xl border bg-card/85 p-6 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-accent ${
                isWip
                    ? 'wip-glow border-wip/25 hover:border-wip/55'
                    : 'border-edge hover:border-edge-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_18px_50px_rgba(0,0,0,0.5)]'
            }`}
        >
            <div className="tilt-glare pointer-events-none absolute inset-0 rounded-xl" />

            <div className="tilt-depth flex items-start justify-between gap-3">
                <h3 className="flex flex-wrap items-center gap-2 text-base leading-snug font-semibold text-ink">
                    {project.name}
                    {isWip && (
                        <span className="rounded border border-wip/40 bg-wip-soft px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider text-wip uppercase">
                            WIP
                        </span>
                    )}
                    {project.flagship && (
                        <span className="rounded border border-accent/40 bg-accent-soft px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider text-accent uppercase">
                            Flagship
                        </span>
                    )}
                </h3>
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.name} on GitHub`}
                    className="-m-3 flex size-11 shrink-0 items-center justify-center text-lg leading-none text-muted transition-colors hover:text-accent"
                >
                    ↗
                </a>
            </div>

            {project.metric && (
                <div className="tilt-depth w-fit rounded-md border border-metric/20 bg-metric-soft px-2.5 py-1 text-xs font-semibold text-metric">
                    {project.metric}
                </div>
            )}

            <p className="tilt-depth flex-1 text-sm leading-relaxed text-muted">
                {project.summary}
            </p>

            <div className="tilt-depth mt-auto flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                    <span
                        key={t}
                        className="rounded-full border border-edge bg-surface px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-muted"
                    >
                        {t}
                    </span>
                ))}
            </div>

            <span className="tilt-depth mt-1 text-xs font-medium text-accent/80 transition-colors group-hover:text-accent">
                Problem &amp; solution →
            </span>
        </article>
    )
}
