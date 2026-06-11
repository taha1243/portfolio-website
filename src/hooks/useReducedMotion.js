import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(callback) {
    const mq = window.matchMedia(QUERY)
    mq.addEventListener('change', callback)
    return () => mq.removeEventListener('change', callback)
}

function getSnapshot() {
    return window.matchMedia(QUERY).matches
}

export function useReducedMotion() {
    return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

let webglSupport = null

export function webglAvailable() {
    if (webglSupport !== null) return webglSupport
    try {
        const canvas = document.createElement('canvas')
        webglSupport = !!(
            canvas.getContext('webgl2') || canvas.getContext('webgl')
        )
    } catch {
        webglSupport = false
    }
    return webglSupport
}
