function Hero() {
    return (
        <section id="inicio" className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="motion-safe:animate-aparecer">
                <p className="text-sm uppercase tracking-widest text-dorado dark:text-dorado-claro">
                    Arte de dominio público
                </p>

                <h1 className="font-titulo text-4xl md:text-5xl lg:text-6xl leading-tight mt-4">
                    Miles de obras maestras, a un clic
                </h1>

                <p className="mt-6 text-lg text-tinta/80 dark:text-crema/80 max-w-prose">
                    Recorre las colecciones del Cleveland Museum of Art desde casa, sin colas y sin horarios.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-burdeos text-marfil hover:opacity-90 transition">
                        Ver colecciones
                    </a>
                    <a href="#como-funciona" className="px-6 py-3 rounded-marco border border-tinta/30 dark:border-crema/30 hover:border-dorado dark:hover:border-dorado-claro transition">
                        Cómo funciona
                    </a>
                </div>
            </div>

            <figure className="motion-safe:animate-aparecer [animation-delay:200ms]">
                <img
                    src="/img/hero.jpg"
                    alt=""
                    className="w-full aspect-[4/5] object-cover rounded-marco shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40"
                />
                <figcaption className="mt-3 text-sm italic text-tinta/70 dark:text-crema/70">
                    Spring Flowers, Claude Monet, 1864
                </figcaption>
            </figure>
        </section>
    )
}

export default Hero