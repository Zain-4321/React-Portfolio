import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Experiance from './components/Experiance'
import Footer from './components/Footer'
import Contact from './components/Contact'
import Portfolio from './components/Portfolio'
import {Toaster} from 'react-hot-toast'

function App() {
  return (
    <>

    <div>
      <Navbar />
      <div className="pt-16"> {/* space for fixed navbar */}
        <section name="Home" id="Home">
          <Home />
        </section>

        <section name="About" id="About">
          <About />
        </section>

        <section name="Portfolio" id="Portfolio">
          <Portfolio />
        </section>

        <section name="Experiance" id="Experiance">
          <Experiance />
        </section>

        <section name="Contact" id="Contact">
          <Contact />
        </section>
      </div>
      <Footer />
    </div>
    <Toaster/>
    </>
    
  )
}

export default App
