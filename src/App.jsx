import { useState } from 'react'
import NavAbove from './components/AnnouncemetBar.jsx'
import NavBar from './components/NavBar.jsx'
import ImageSection from './components/ImageSection.jsx'
import CardsSection from './components/CardsSection.jsx'

function App() {

  return (
    <>
    <header>
      <NavAbove />
      <NavBar />
    </header>
    <section>
      <ImageSection />
    </section>
    <section>
      <CardsSection />
    </section>
    </>
  )
}

export default App
