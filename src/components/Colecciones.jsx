const colecciones = [
    { nombre: '', obras: 0, imagen: '', alt: '' },
    { nombre: '', obras: 0, imagen: '', alt: '' },
    { nombre: '', obras: 0, imagen: '', alt: '' },
    { nombre: '', obras: 0, imagen: '', alt: '' },
    { nombre: '', obras: 0, imagen: '', alt: '' },
    { nombre: '', obras: 0, imagen: '', alt: '' },
]

function Colecciones() {
    return (
        <section id="colecciones" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            {/* Cabecera de la sección */}
            <div className="mb-10 md:mb-12">
                <h2 className="font-titulo text-3xl md:text-4xl">
                    {/* título, ej. "Colecciones" */}
                </h2>
                <p className="mt-3 text-tinta/80 dark:text-crema/80 max-w-prose">
                    {/* frase corta */}
                </p>
            </div>

            {/* Rejilla de tarjetas */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {colecciones.map((coleccion) => (
                    <article key={coleccion.nombre} className="group overflow-hidden rounded-marco shadow-cuadro bg-crema/50 dark:bg-crema/5">
                        <img
                            src={coleccion.imagen}
                            alt={coleccion.alt}
                            className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="p-4 flex items-center justify-between">
                            <h3 className="font-titulo text-xl">{coleccion.nombre}</h3>
                            <span className="text-sm text-dorado dark:text-dorado-claro">{coleccion.obras} obras</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Colecciones