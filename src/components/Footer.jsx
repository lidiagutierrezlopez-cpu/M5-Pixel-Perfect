function Footer() {
    return (
        <footer className="border-t border-tinta/10 dark:border-crema/10">
            <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <p className="font-titulo text-xl">
                    El Museo En Tu Bolsillo
                </p>

                <nav className="flex flex-wrap gap-6 text-sm">
                    <a href="#colecciones" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Colecciones</a>
                    <a href="#como-funciona" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Cómo funciona</a>
                    <a href="#contacto" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Contacto</a>
                </nav>
            </div>

            <div className="max-w-6xl mx-auto px-4 pb-10 flex flex-col md:flex-row md:justify-between gap-2 text-sm text-tinta/60 dark:text-crema/60">
                <p>
                    Imágenes: Cleveland Museum of Art, Open Access
                </p>
                <p>
                    Lidia Gutiérrez López
                </p>
            </div>
        </footer>
    )
}

export default Footer