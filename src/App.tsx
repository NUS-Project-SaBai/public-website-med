import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Journey from './components/Journey'
import Initiatives from './components/Initiatives'
import Team from './components/Team'
import Support from './components/Support'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div id="home">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Journey />
        <Initiatives />
        <Team />
        <Support />
      </main>
      <Footer />
    </div>
  )
}
