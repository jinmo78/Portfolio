import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MobileActionBar from './components/MobileActionBar'
import Services from './components/Services'
import Work from './components/Work'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <About />
      </main>
      <div id="closing">
        <Contact />
        <Footer />
      </div>
      <MobileActionBar />
    </>
  )
}
