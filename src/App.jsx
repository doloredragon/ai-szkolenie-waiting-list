import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Instructor from './components/Instructor'
import Details from './components/Details'
import FAQ from './components/FAQ'
import WaitingListForm from './components/WaitingListForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Hero />
      <About />
      <Instructor />
      <Details />
      <WaitingListForm />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
