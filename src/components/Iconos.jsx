function Icono({ children }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-5"
        >
            {children}
        </svg>
    )
}

export function IconoSol() {
    return (
        <Icono>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </Icono>
    )
}

export function IconoLuna() {
    return (
        <Icono>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </Icono>
    )
}

export function IconoMenu() {
    return (
        <Icono>
            <path d="M4 6h16M4 12h16M4 18h16" />
        </Icono>
    )
}

export function IconoCerrar() {
    return (
        <Icono>
            <path d="M6 6l12 12M18 6L6 18" />
        </Icono>
    )
}