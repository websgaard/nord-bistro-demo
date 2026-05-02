import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import About from './components/About'
import MenuPreview from './components/MenuPreview'
import Gallery from './components/Gallery'
import OpeningHours from './components/OpeningHours'
import BookingContact from './components/BookingContact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-nord-charcoal focus:px-4 focus:py-2 focus:text-nord-cream"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <MenuPreview />
        <Gallery />
        <OpeningHours />
        <BookingContact />
      </main>
      <Footer />
    </>
  )
}
