const pasos = [
    { numero: '01', titulo: 'Busca', texto: 'Encuentra obras por artista, época o estilo.' },
    { numero: '02', titulo: 'Explora', texto: 'Mira cada obra en alta calidad y descubre su historia.' },
    { numero: '03', titulo: 'Guarda', texto: 'Crea tu propia colección con tus obras favoritas.' },
]

function ComoFunciona() {
    return (
        <section id="como-funciona" className="py-16 md:py-24 bg-tinta text-marfil dark:bg-crema/5 dark:text-crema">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="font-titulo text-3xl md:text-4xl text-center">
                    Cómo funciona
                </h2>

                <ol className="mt-12 flex flex-col md:flex-row gap-10 md:gap-8">
                    {pasos.map((paso) => (
                        <li key={paso.numero} className="flex-1 text-center md:text-left">
                            <span className="font-titulo text-5xl text-dorado-claro">{paso.numero}</span>
                            <h3 className="mt-4 text-xl font-semibold">{paso.titulo}</h3>
                            <p className="mt-2 text-marfil/80 dark:text-crema/80">{paso.texto}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default ComoFunciona