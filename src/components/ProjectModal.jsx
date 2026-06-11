import { useEffect, useRef } from 'react'

/*
 * Native <dialog> via showModal(): the browser provides the focus trap,
 * Esc handling, and top-layer rendering — no manual keyboard wiring.
 */
export default function ProjectModal({ project, onClose }) {
    const dialog = useRef(null)

    useEffect(() => {
        const d = dialog.current
        d.showModal()
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = ''
            d.close()
        }
    }, [])

    if (!project) return null

    return (
        <dialog
            ref={dialog}
            onCancel={onClose}
            onClick={(e) => {
                if (e.target === dialog.current) onClose()
            }}
            aria-labelledby="project-modal-title"
            className="modal-in m-auto max-h-[85vh] w-[min(36rem,calc(100vw-2.5rem))] overflow-y-auto rounded-2xl border border-edge bg-surface p-7 text-ink shadow-[0_32px_90px_rgba(0,0,0,0.6)] backdrop:bg-bg/80 backdrop:backdrop-blur-sm sm:p-9"
        >
            <div className="mb-5 flex items-start justify-between gap-4">
                <h3 id="project-modal-title" className="font-display text-xl font-bold text-ink">
                    {project.name}
                </h3>
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="rounded-md border border-edge px-2.5 py-1 text-sm text-muted transition-colors hover:border-edge-hover hover:text-ink"
                >
                    Esc ✕
                </button>
            </div>

            {project.metric && (
                <div className="mb-5 w-fit rounded-md border border-metric/20 bg-metric-soft px-3 py-1.5 text-sm font-semibold text-metric">
                    {project.metric}
                </div>
            )}

            <h4 className="mb-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
                Problem
            </h4>
            <p className="mb-5 text-sm leading-relaxed text-muted">{project.problem}</p>

            <h4 className="mb-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
                Solution
            </h4>
            <p className="mb-6 text-sm leading-relaxed text-muted">{project.solution}</p>

            <div className="mb-7 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                    <span
                        key={t}
                        className="rounded-full border border-edge bg-card px-2.5 py-0.5 text-xs font-medium text-muted"
                    >
                        {t}
                    </span>
                ))}
            </div>

            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
            >
                View on GitHub ↗
            </a>
        </dialog>
    )
}
