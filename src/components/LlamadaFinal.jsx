function LlamadaFinal() {
    return (
        <section id="contacto" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            <div className="rounded-marco bg-burdeos text-marfil px-6 py-12 md:px-12 md:py-16 text-center shadow-cuadro dark:ring-1 dark:ring-dorado-claro/40">
                <h2 className="font-titulo text-3xl md:text-4xl">
                    {/* título, ej. "Empieza tu visita" */}
                </h2>
                <p className="mt-4 text-marfil/80 max-w-prose mx-auto">
                    {/* frase corta */}
                </p>

                <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
                    <a href="" className="px-6 py-3 rounded-marco bg-marfil text-burdeos font-semibold hover:opacity-90 transition">
                        {/* botón principal, ej. "Entrar a la galería" */}
                    </a>
                    <a href="" className="px-6 py-3 rounded-marco border border-marfil/50 hover:border-marfil transition">
                        {/* botón secundario, ej. "Escríbenos" */}
                    </a>
                </div>
            </div>
        </section>
    )
}

export default LlamadaFinal