import { useState, useEffect } from 'react'

const enlaces = [
    { texto: 'Colecciones', href: '#colecciones' },
    { texto: 'Cómo funciona', href: '#como-funciona' },
    { texto: 'Contacto', href: '#contacto' },
]

function Header() {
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
        <header className="sticky top-0 z-10 bg-marfil/90 dark:bg-noche/90 backdrop-blur border-b border-tinta/10 dark:border-crema/10">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <a href="#inicio" className="font-titulo text-2xl">
                    El Museo En Tu Bolsillo
                </a>

                <nav className="hidden md:flex gap-8">
                    {enlaces.map((enlace) => (
                        <a
                            key={enlace.href}
                            href={enlace.href}
                            className="hover:text-dorado dark:hover:text-dorado-claro transition-colors"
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
                        className="p-2 rounded-marco border border-dorado dark:border-dorado-claro"
                    >
                        {oscuro ? '☀️' : '🌙'}
                    </button>

                    <button
                        type="button"
                        onClick={cambiarMenu}
                        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={menuAbierto}
                        aria-controls="menu-movil"
                        className="md:hidden p-2 rounded-marco border border-dorado dark:border-dorado-claro"
                    >
                        {menuAbierto ? "X" : "☰"}
                    </button>
                </div>
            </div>

            {menuAbierto && (
                <nav
                    id="menu-movil"
                    className="md:hidden border-t border-tinta/10 dark:border-crema/10 px-4 py-4 flex flex-col gap-4"
                >
                    {enlaces.map((enlace) => (
                        <a
                            key={enlace.href}
                            href={enlace.href}
                            onClick={cerrarMenu}
                            className="py-2 hover:text-dorado dark:hover:text-dorado-claro transition-colors"
                        >
                            {enlace.texto}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    )
}

export default Header