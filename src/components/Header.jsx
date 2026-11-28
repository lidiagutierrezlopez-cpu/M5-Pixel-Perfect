import { useState, useEffect } from 'react'
import { IconoSol, IconoLuna, IconoMenu, IconoCerrar } from './Iconos'

const enlaces = [
    { texto: 'Colecciones', href: '#colecciones' },
    { texto: 'Cómo funciona', href: '#como-funciona' },
    { texto: 'Contacto', href: '#contacto' },
]

export default function Header() {
    const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'));
    const [menuAbierto, setMenuAbierto] = useState(false)

    useEffect(() => {
        document.documentElement.classList.toggle("dark", oscuro)
        localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
    }, [oscuro])

    function cambiarModo(){
        setOscuro(!oscuro);
    }

    function cambiarMenu() {
        setMenuAbierto(!menuAbierto)
    }

    function cerrarMenu() {
        setMenuAbierto(false)
    }

    return (
        <header className="sticky top-0 z-10 bg-fondo/90 backdrop-blur border-b border-texto/10">
            <div className="contenedor py-4 flex items-center justify-between">
                <a href="#inicio" className="font-titulo text-2xl">
                    El Museo En Tu Bolsillo
                </a>

                <nav className="hidden md:flex gap-8">
                    {enlaces.map((enlace) => (
                        <a
                            key={enlace.href}
                            href={enlace.href}
                            className="hover:text-acento transition-colors"
                        >
                            {enlace.texto}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={cambiarModo}
                        aria-label="Cambiar modo de color"
                        aria-pressed={oscuro}
                        className="p-2 rounded-marco border border-acento"
                    >
                        {oscuro ? <IconoSol /> : <IconoLuna />}
                    </button>

                    <button
                        type="button"
                        onClick={cambiarMenu}
                        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={menuAbierto}
                        aria-controls="menu-movil"
                        className="md:hidden p-2 rounded-marco border border-acento"
                    >
                        {menuAbierto ? <IconoCerrar /> : <IconoMenu />}
                    </button>
                </div>
            </div>

            {menuAbierto && (
                <nav
                    id="menu-movil"
                    className="md:hidden bg-fondo border-t border-texto/10 px-margen py-4 flex flex-col gap-4"
                >
                    {enlaces.map((enlace) => (
                        <a
                            key={enlace.href}
                            href={enlace.href}
                            onClick={cerrarMenu}
                            className="py-2 hover:text-acento transition-colors"
                        >
                            {enlace.texto}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    )
}