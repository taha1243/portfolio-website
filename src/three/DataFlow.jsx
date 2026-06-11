import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/*
 * Background particle system: documents flowing through an AI pipeline.
 * Each particle travels left → right through three stages —
 *   raw      (wide chaotic scatter, slate)
 *   processed (tight converging stream, azure)
 *   decision (ordered lanes, green)
 * Everything is computed in the vertex shader from per-particle
 * attributes, so the CPU cost per frame is a single uniform update.
 */

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;

attribute float aOffset;
attribute float aSpeed;
attribute float aSize;
attribute vec3  aRand;

varying vec3  vColor;
varying float vAlpha;

void main() {
    float p = fract(aOffset + uTime * aSpeed);
    float x = mix(-17.0, 17.0, p);

    // Stage weights along the pipeline
    float s1 = 1.0 - smoothstep(0.20, 0.42, p);
    float s3 = smoothstep(0.60, 0.82, p);
    float s2 = clamp(1.0 - s1 - s3, 0.0, 1.0);

    // Raw: wide scatter with slow wobble
    float yRaw = (aRand.x - 0.5) * 11.0 + sin(uTime * 0.6 + aRand.z * 40.0) * 0.5;
    float zRaw = (aRand.y - 0.5) * 6.0;

    // Processed: tight stream with a gentle travelling wave
    float yStr = (aRand.x - 0.5) * 1.6 + sin(x * 0.55 + uTime * 0.7) * 0.35;
    float zStr = (aRand.y - 0.5) * 1.2;

    // Decision: snap into ordered lanes
    float yGrid = (floor(aRand.x * 5.0) - 2.0) * 1.5;
    float zGrid = (floor(aRand.y * 3.0) - 1.0) * 1.1;

    float y = yRaw * s1 + yStr * s2 + yGrid * s3;
    float z = zRaw * s1 + zStr * s2 + zGrid * s3;

    vec3 cRaw = vec3(0.50, 0.53, 0.68);
    vec3 cMid = vec3(0.31, 0.56, 0.97);
    vec3 cEnd = vec3(0.13, 0.77, 0.37);
    vColor = cRaw * s1 + cMid * s2 + cEnd * s3;

    // Fade in/out at pipeline edges
    vAlpha = smoothstep(0.0, 0.06, p) * (1.0 - smoothstep(0.93, 1.0, p));

    vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (52.0 / -mv.z);
}
`

const fragmentShader = /* glsl */ `
uniform float uFade;

varying vec3  vColor;
varying float vAlpha;

void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.08, d) * vAlpha * 0.65 * uFade;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
}
`

function Particles({ count }) {
    const material = useRef()

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry()
        const positions = new Float32Array(count * 3) // unused; position comes from the shader
        const offsets = new Float32Array(count)
        const speeds = new Float32Array(count)
        const sizes = new Float32Array(count)
        const rand = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            offsets[i] = Math.random()
            // Full pipeline traversal in ~25–50s — slow and unobtrusive
            speeds[i] = 0.02 + Math.random() * 0.02
            sizes[i] = 0.9 + Math.random() * 1.6
            rand[i * 3] = Math.random()
            rand[i * 3 + 1] = Math.random()
            rand[i * 3 + 2] = Math.random()
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geo.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 1))
        geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))
        geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
        geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 3))
        return geo
    }, [count])

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uFade: { value: 1 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
        }),
        [],
    )

    useFrame((state, delta) => {
        const u = material.current.uniforms
        u.uTime.value = state.clock.elapsedTime
        // Fade particles down (never fully out) once the user scrolls past
        // the hero — keeps the effect memorable without sitting behind
        // text-dense sections at full intensity. Also a GPU/battery saver.
        const target = THREE.MathUtils.clamp(
            1 - (window.scrollY / (window.innerHeight * 0.9)) * 0.7,
            0.3,
            1,
        )
        u.uFade.value = THREE.MathUtils.damp(u.uFade.value, target, 3, delta)
    })

    return (
        <points frustumCulled={false} geometry={geometry}>
            <shaderMaterial
                ref={material}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

function Scene({ count }) {
    const group = useRef()
    const pointer = useRef({ x: 0, y: 0 })

    // The canvas sits behind the page content, so it never receives
    // pointer events itself — track the pointer at window level.
    useEffect(() => {
        const onMove = (e) => {
            pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
            pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
    }, [])

    // Gentle pointer parallax
    useFrame((state, delta) => {
        const g = group.current
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.06, 2, delta)
        g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.04, 2, delta)
    })

    return (
        <group ref={group}>
            <Particles count={count} />
        </group>
    )
}

export default function DataFlow() {
    const count = window.innerWidth < 768 ? 2200 : 5500

    return (
        <div className="fixed inset-0 -z-10" aria-hidden="true">
            <Canvas
                camera={{ position: [0, 0, 15], fov: 50 }}
                dpr={[1, 1.5]}
                gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
            >
                <Scene count={count} />
            </Canvas>
            <div className="bg-scrim pointer-events-none absolute inset-0" />
        </div>
    )
}
