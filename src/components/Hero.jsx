function Hero() {
    return (
        <section id="inicio" className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Texto */}
            <div className="motion-safe:animate-aparecer">
                <p className="text-sm uppercase tracking-widest text-dorado dark:text-dorado-claro">
                    {/* etiqueta pequeña, ej. "Arte de dominio público" */}
                </p>

                <h1 className="font-titulo text-4xl md:text-5xl lg:text-6xl leading-tight mt-4">
                    {/* titular */}
                </h1>

                <p className="mt-6 text-lg text-tinta/80 dark:text-crema/80 max-w-prose">
                    {/* frase corta */}
                </p>

                {/* Botones */}
                <div className="mt-8 flex flex-wrap gap-4">
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-burdeos text-marfil hover:opacity-90 transition">
                        {/* botón principal, ej. "Ver colecciones" */}
                    </a>
                    <a href="#como-funciona" className="px-6 py-3 rounded-marco border border-tinta/30 dark:border-crema/30 hover:border-dorado dark:hover:border-dorado-claro transition">
                        {/* botón secundario, ej. "Cómo funciona" */}
                    </a>
                </div>
            </div>

            {/* Obra destacada */}
            <figure className="motion-safe:animate-aparecer [animation-delay:200ms]">
                <img
                    src=""
                    alt=""
                    className="w-full aspect-[4/5] object-cover rounded-marco shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40"
                />
                <figcaption className="mt-3 text-sm italic text-tinta/70 dark:text-crema/70">
                    {/* título, autor y año */}
                </figcaption>
            </figure>
        </section>
    )
}

export default Hero