import Header from './components/Header'
import Hero from './components/Hero'
import Colecciones from './components/Colecciones'
import ComoFunciona from './components/ComoFunciona'
import ObraDelDia from './components/ObraDelDia'
import Cifras from './components/Cifras'
import LlamadaFinal from './components/LlamadaFinal'
import Footer from './components/Footer'
import Revelar from './components/Revelar'

export default function App() {
    return (
        <>
            <Header />

            <main className="overflow-x-clip">
                <Hero />
                <Revelar><Colecciones /></Revelar>
                <Revelar><ComoFunciona /></Revelar>
                <Revelar><ObraDelDia /></Revelar>
                <Revelar><Cifras /></Revelar>
                <Revelar><LlamadaFinal /></Revelar>
            </main>

            <Footer />
        </>
    )
}