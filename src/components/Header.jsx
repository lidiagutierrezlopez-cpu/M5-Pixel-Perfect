import { useState, useEffect } from 'react'

function Header() {
    const [oscuro, setOscuro] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", oscuro)
    }, [oscuro])

    function cambiarModo(){
        setOscuro(!oscuro);
    }

    return (
        <header className="sticky top-0 z-10 bg-marfil/90 dark:bg-noche/90 backdrop-blur border-b border-tinta/10 dark:border-crema/10">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#inicio" className="font-titulo text-2xl">
                    Museo U-Tad
                </a>

                {/* Menú: oculto en móvil, visible desde md */}
                <nav className="hidden md:flex gap-8">
                    <a href="#colecciones" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Colecciones</a>
                    <a href="#como-funciona" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Cómo funciona</a>
                    <a href="#contacto" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Contacto</a>
                </nav>

                {/* Botón de modo oscuro */}
                <button
                    type="button"
                    onClick={cambiarModo}
                    aria-label="Cambiar modo de color"
                    className="p-2 rounded-marco border border-dorado dark:border-dorado-claro"
                >
                    {oscuro ? '☀️' : '🌙'}
                </button>
            </div>
        </header>
    )
}

export default Header