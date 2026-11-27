const obra = {
    titulo: '',
    autor: '',
    anio: '',
    tecnica: '',
    descripcion: '',
    imagen: '',
    alt: '',
}

function ObraDelDia() {
    return (
        <section id="obra-del-dia" className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-8 lg:grid-cols-3 lg:items-center">
            {/* Imagen: ocupa 2 de 3 columnas en escritorio */}
            <figure className="lg:col-span-2">
                <img
                    src={obra.imagen}
                    alt={obra.alt}
                    className="w-full aspect-[16/10] object-cover rounded-marco shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40"
                />
            </figure>

            {/* Cartela */}
            <div className="border-l-4 border-dorado dark:border-dorado-claro pl-6">
                <p className="text-sm uppercase tracking-widest text-dorado dark:text-dorado-claro">Obra del día</p>
                <h2 className="mt-3 font-titulo text-3xl md:text-4xl">{obra.titulo}</h2>
                <p className="mt-2 italic">{obra.autor}, {obra.anio}</p>
                <p className="mt-1 text-sm text-tinta/70 dark:text-crema/70">{obra.tecnica}</p>
                <p className="mt-6 text-tinta/80 dark:text-crema/80">{obra.descripcion}</p>
            </div>
        </section>
    )
}

export default ObraDelDia