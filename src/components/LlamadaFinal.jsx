export default function LlamadaFinal() {
    return (
        <section id="contacto" className="contenedor py-seccion md:py-seccion-amplia">
            <div className="rounded-marco bg-destacado text-sobre-destacado px-6 py-bloque md:px-bloque md:py-seccion text-center shadow-cuadro dark:ring-1 dark:ring-acento/40">
                <h2 className="font-titulo text-3xl md:text-4xl">
                    Empieza tu visita
                </h2>
                <p className="mt-4 text-sobre-destacado max-w-prose mx-auto">
                    Entra en la galería y descubre tu próxima obra favorita. Es gratis y no necesitas registrarte.
                </p>

                <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
                    <a href="#colecciones" className="px-6 py-3 rounded-marco bg-sobre-destacado text-destacado font-semibold hover:opacity-90 transition">
                        Entrar a la galería
                    </a>
                    <a href="mailto:soporteMuseo@gmail.com" className="px-6 py-3 rounded-marco border border-sobre-destacado/50 hover:border-sobre-destacado transition">
                        Escríbenos
                    </a>
                </div>
            </div>
        </section>
    )
}