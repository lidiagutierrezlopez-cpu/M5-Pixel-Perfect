function Footer() {
    return (
        <footer className="border-t border-tinta/10 dark:border-crema/10">
            {/* Parte de arriba: nombre y enlaces */}
            <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <p className="font-titulo text-xl">
                    {/* nombre de tu galería */}
                </p>

                <nav className="flex flex-wrap gap-6 text-sm">
                    <a href="#colecciones" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Colecciones</a>
                    <a href="#como-funciona" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Cómo funciona</a>
                    <a href="#contacto" className="hover:text-dorado dark:hover:text-dorado-claro transition-colors">Contacto</a>
                </nav>
            </div>

            {/* Parte de abajo: créditos */}
            <div className="max-w-6xl mx-auto px-4 pb-10 flex flex-col md:flex-row md:justify-between gap-2 text-sm text-tinta/60 dark:text-crema/60">
                <p>
                    {/* crédito de las imágenes */}
                </p>
                <p>
                    {/* tu nombre y el año */}
                </p>
            </div>
        </footer>
    )
}

export default Footer