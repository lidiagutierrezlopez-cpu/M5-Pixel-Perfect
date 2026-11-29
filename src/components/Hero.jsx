export default function Hero() {
    return (
        <section id="inicio" className="contenedor py-seccion md:py-seccion-amplia grid gap-bloque md:grid-cols-2 md:items-center xl:gap-20">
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
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-destacado text-sobre-destacado hover:opacity-90 transition">
                        Ver colecciones
                    </a>
                    <a href="#como-funciona" className="px-6 py-3 rounded-marco border border-texto/30 hover:border-acento transition">
                        Cómo funciona
                    </a>
                </div>
            </div>

            <figure className="relative motion-safe:animate-aparecer-retrasada w-full max-w-md mx-auto md:max-w-none mb-bloque">
                <img
                    src="/img/hero.jpg"
                    alt="Óleo vertical con grupos de flores sobre un fondo oscuro. Abajo a la derecha, unas peonías de color blanco rosado, con pétalos esponjosos, descansan en el suelo rodeadas de otras flores. Encima hay racimos de pequeñas lilas azules, sobre los que crecen geranios rosas y frondosos. A la izquierda, unas hortensias en maceta forman nubes de pétalos blancos y morados. Las hojas verdes suben hacia unos geranios rojos y difuminados que se funden con la oscuridad del fondo."
                    className="w-full aspect-cuadro object-cover rounded-marco shadow-cuadro marco-obra"
                />
                <figcaption className="absolute bottom-0 right-margen translate-y-1/2 max-w-xs bg-fondo border-l-4 border-acento px-margen py-3">
                    <span className="block font-titulo text-lg italic">Flores de primavera</span>
                    <span className="block mt-1 text-xs uppercase tracking-widest text-texto/70">Claude Monet · 1864</span>
                </figcaption>
            </figure>
        </section>
    )
}