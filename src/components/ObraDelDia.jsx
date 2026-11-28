const obra = {
    titulo: 'Marea baja en Pourville, cerca de Dieppe',
    autor: 'Claude Monet',
    anio: '1882',
    tecnica: 'Óleo sobre tela',
    descripcion: `Una de las vistas que Claude Monet pintó de Pourville, un pueblo de pescadores en la costa de Normandía. Al artista el pueblo no le parecía nada especial, pero le inspiraban sus playas y acantilados. La pintó en la primavera de 1882, alojado en un pequeño hotel parecido a las casas que se ven al pie del acantilado.`,
    imagen: '/img/obraDelDia.jpg',
    alt: 'Óleo horizontal con el mar en la mitad inferior y un cielo azul despejado en la superior. Desde la derecha entra un acantilado en tonos melocotón, crema y amarillo, con hierba verde en lo alto, que se refleja en el agua. En la estrecha playa se ven pequeñas figuras de personas, y a la izquierda, dunas de arena en el horizonte.',
}

function ObraDelDia() {
    return (
        <section id="obra-del-dia" className="contenedor py-seccion md:py-seccion-amplia grid gap-8 md:grid-cols-5 md:items-center lg:grid-cols-3 xl:gap-12">
            <figure className="peer md:col-span-3 lg:col-span-2">
                <img
                    src={obra.imagen}
                    alt={obra.alt}
                    className="w-full aspect-16/10 object-cover rounded-marco shadow-cuadro outline-8 outline-acento/60"
                />
            </figure>

            <div className="relative border-l-4 border-acento pl-6 md:col-span-2 lg:col-span-1 lg:p-8 lg:bg-fondo lg:-translate-x-24 lg:peer-hover:translate-x-0 xl:-mr-16 motion-safe:transition-transform duration-500 ease-out">
                <p className="text-sm uppercase tracking-widest text-acento">Obra del día</p>
                <h2 className="mt-3 font-titulo text-2xl md:text-3xl lg:text-4xl text-balance hyphens-auto">{obra.titulo}</h2>
                <p className="mt-2 italic">{obra.autor}, {obra.anio}</p>
                <p className="mt-1 text-sm text-texto/70">{obra.tecnica}</p>
                <p className="mt-6 text-texto/80">{obra.descripcion}</p>
            </div>
        </section>
    )
}

export default ObraDelDia