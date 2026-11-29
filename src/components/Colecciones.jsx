const colecciones = [
    { nombre: 'Impresionismo', obras: 120, imagen: '/img/impresionismo.jpg', alt: 'Water Lilies, Monet, 1915' },
    { nombre: 'Arte japonés', obras: 85, imagen: '/img/japones.jpg', alt: 'Landscape, Sōami, early 1500s' },
    { nombre: 'Antiguo Egipto', obras: 64, imagen: '/img/egipto.jpg', alt: 'Nome Gods Bearing Offerings, c. 1391–1353 BCE' },
    { nombre: 'Retratos', obras: 150, imagen: '/img/retratos.jpg', alt: 'Portrait of Dora Wheeler, William Merritt Chase, 1882–83' },
    { nombre: 'Paisajes', obras: 98, imagen: '/img/paisajes.jpg', alt: 'Rocky, Wooded Landscape with a Dell and Weir, Thomas Gainsborough, 1782–1783' },
    { nombre: 'Escultura', obras: 72, imagen: '/img/escultura.jpg', alt: 'Fata Morgana, Giambologna, c. 1572' },
]

export default function Colecciones() {
    return (
        <section id="colecciones" className="contenedor py-seccion md:py-seccion-amplia">
            <div className="mb-respiro md:mb-bloque">
                <h2 className="font-titulo text-3xl md:text-4xl">
                    Colecciones
                </h2>
                <p className="mt-3 text-texto/80 max-w-prose">
                    Seis recorridos para empezar, desde el antiguo Egipto hasta el impresionismo.
                </p>
            </div>

            <div className="grid gap-hueco md:grid-cols-2 lg:grid-cols-3">
                {colecciones.map((coleccion) => (
                    <article key={coleccion.nombre} className="group overflow-hidden rounded-marco shadow-cuadro bg-superficie transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-cuadro-elevado">
                        <img
                            src={coleccion.imagen}
                            alt={coleccion.alt}
                            className="w-full aspect-tarjeta object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="p-4 flex items-center justify-between">
                            <h3 className="font-titulo text-xl transition-colors group-hover:text-acento">{coleccion.nombre}</h3>
                            <span className="text-sm text-acento">{coleccion.obras} obras</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}