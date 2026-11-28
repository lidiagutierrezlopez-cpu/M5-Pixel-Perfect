function LlamadaFinal() {
    return (
        <section id="contacto" className="contenedor py-seccion md:py-seccion-amplia">
            <div className="rounded-marco bg-burdeos text-marfil px-6 py-12 md:px-12 md:py-16 text-center shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40">
                <h2 className="font-titulo text-3xl md:text-4xl">
                    Empieza tu visita
                </h2>
                <p className="mt-4 text-marfil/80 max-w-prose mx-auto">
                    Entra en la galería y descubre tu próxima obra favorita. Es gratis y no necesitas registrarte.
                </p>

                <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-marfil text-burdeos font-semibold hover:opacity-90 transition">
                        Entrar a la galería
                    </a>
                    <a href="mailto:soporteMuseo@gmail.com" className="px-6 py-3 rounded-marco border border-marfil/50 hover:border-marfil transition">
                        Escríbenos
                    </a>
                </div>
            </div>
        </section>
    )
}

export default LlamadaFinal