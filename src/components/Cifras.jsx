const cifras = [
    { valor: '', etiqueta: '' },
    { valor: '', etiqueta: '' },
    { valor: '', etiqueta: '' },
    { valor: '', etiqueta: '' },
]

function Cifras() {
    return (
        <section id="cifras" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {cifras.map((cifra) => (
                    <div key={cifra.etiqueta} className="flex flex-col-reverse items-center text-center p-6 rounded-marco border border-tinta/10 dark:border-crema/10">
                        <dt className="mt-2 text-sm uppercase tracking-widest text-tinta/70 dark:text-crema/70">{cifra.etiqueta}</dt>
                        <dd className="font-titulo text-4xl md:text-5xl text-dorado dark:text-dorado-claro">{cifra.valor}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

export default Cifras