import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Journey from './components/Journey'
import Team from './components/Team'
import Support from './components/Support'
import Footer from './components/Footer'
import SunGlow from './components/SunGlow'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Journey />
        <Team />
        <Support />
      </main>
      <Footer />
      <SunGlow />
    </>
  )
}
