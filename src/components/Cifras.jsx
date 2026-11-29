const cifras = [
    { valor: '+30.000', etiqueta: 'Obras' },
    { valor: '+5.000', etiqueta: 'Artistas' },
    { valor: '50', etiqueta: 'Siglos de historia' },
    { valor: '100 %', etiqueta: 'Gratis' },
]

export default function Cifras() {
    return (
        <section id="cifras" className="contenedor py-seccion md:py-seccion-amplia">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-bloque border-y border-acento/40 py-bloque md:divide-x md:divide-acento/30">
                {cifras.map((cifra) => (
                    <div key={cifra.etiqueta} className="flex flex-col-reverse items-center text-center px-margen">
                        <dt className="mt-3 text-sm uppercase tracking-widest text-texto/70 before:block before:w-8 before:h-px before:mx-auto before:mb-3 before:bg-acento">{cifra.etiqueta}</dt>
                        <dd className="font-titulo text-3xl md:text-5xl text-acento lining-nums tabular-nums">{cifra.valor}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}