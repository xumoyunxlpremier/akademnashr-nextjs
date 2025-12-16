import Features from './components/Features/Features'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Promo from './components/Promo/Promo'

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Features />
                <Promo />
            </main>
            <Footer />
        </>
    )
}

