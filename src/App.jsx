import React from 'react'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Feature from './components/Feature'
import WorkFlow from './components/WorkFlow'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const App = () => {
  return (
   <main>
    <NavBar />
    <Hero />
    <Feature />
    <WorkFlow />
    <Pricing />
    <Testimonials />
    <Footer />
   </main>
  )
}

export default App