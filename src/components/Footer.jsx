import logoMark from '../assets/logo-mark-dark.png'

export default function Footer() {
    return (
        <footer className="border-t border-edge/60 py-8">
            <img src={logoMark} alt="" className="mx-auto mb-3 h-6 w-auto opacity-70" />
            <p className="text-center text-xs text-muted">
                Taha El Marzouki · AI &amp; Data Engineer · {new Date().getFullYear()}
            </p>
        </footer>
    )
}
