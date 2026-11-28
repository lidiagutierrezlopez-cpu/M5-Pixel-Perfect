function Hero() {
    return (
        <section id="inicio" className="contenedor py-seccion md:py-seccion-amplia grid gap-12 md:grid-cols-2 md:items-center xl:gap-20">
            <div className="motion-safe:animate-aparecer">
                <p className="text-sm uppercase tracking-widest text-acento">
                    Arte de dominio público
                </p>

                <h1 className="font-titulo text-4xl lg:text-5xl xl:text-6xl leading-tight mt-4 text-balance">
                    Miles de obras maestras, a un clic
                </h1>

                <p className="mt-6 text-lg text-texto/80 max-w-prose">
                    Recorre las colecciones del Cleveland Museum of Art desde casa, sin colas y sin horarios.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-burdeos text-marfil hover:opacity-90 transition">
                        Ver colecciones
                    </a>
                    <a href="#como-funciona" className="px-6 py-3 rounded-marco border border-texto/30 hover:border-acento transition">
                        Cómo funciona
                    </a>
                </div>
            </div>

            <figure className="motion-safe:animate-aparecer [animation-delay:200ms] w-full max-w-md mx-auto md:max-w-none">
                <img
                    src="/img/hero.jpg"
                    alt="Óleo vertical con grupos de flores sobre un fondo oscuro. Abajo a la derecha, unas peonías de color blanco rosado, con pétalos esponjosos, descansan en el suelo rodeadas de otras flores. Encima hay racimos de pequeñas lilas azules, sobre los que crecen geranios rosas y frondosos. A la izquierda, unas hortensias en maceta forman nubes de pétalos blancos y morados. Las hojas verdes suben hacia unos geranios rojos y difuminados que se funden con la oscuridad del fondo."
                    className="w-full aspect-4/5 object-cover rounded-marco shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40"
                />
                <figcaption className="mt-3 text-sm italic text-texto/70">
                    Spring Flowers, Claude Monet, 1864
                </figcaption>
            </figure>
        </section>
    )
}

export default Hero