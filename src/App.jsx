import { lazy, Suspense } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stack from './components/Stack.jsx'
import Projects from './components/Projects.jsx'
import Wip from './components/Wip.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReducedMotion, webglAvailable } from './hooks/useReducedMotion.js'

// Lazy: the content shell renders immediately; the WebGL bundle
// is fetched after, and never at all when 3D is disabled.
const DataFlow = lazy(() => import('./three/DataFlow.jsx'))

export default function App() {
    const reducedMotion = useReducedMotion()
    const show3D = !reducedMotion && webglAvailable()

    return (
        <>
            <div className="bg-fallback fixed inset-0 -z-20" aria-hidden="true" />
            {show3D && (
                <Suspense fallback={null}>
                    <DataFlow />
                </Suspense>
            )}

            <a
                href="#projects"
                className="sr-only z-100 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
                Skip to projects
            </a>
            <Nav />
            <main id="main">
                <Hero />
                <Stack />
                <Projects />
                <Wip />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
