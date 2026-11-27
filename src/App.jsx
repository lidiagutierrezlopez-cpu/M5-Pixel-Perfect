import Header from './components/Header'
import Hero from './components/Hero'
import Colecciones from './components/Colecciones'
import ComoFunciona from './components/ComoFunciona'
import ObraDelDia from './components/ObraDelDia'
import Cifras from './components/Cifras'
import LlamadaFinal from './components/LlamadaFinal'
import Footer from './components/Footer'

function App() {
    return (
        <>
            <Header />

            <main>
                <Hero />
                <Colecciones />
                <ComoFunciona />
                <ObraDelDia />
                <Cifras />
                <LlamadaFinal />
            </main>

            <Footer />
        </>
    )
}

export default App