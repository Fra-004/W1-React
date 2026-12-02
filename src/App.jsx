
import './App.css'
import { useState } from 'react'
import Navbar from './components/barraRicerca.jsx'
import fantasy from './data/fantasy.json'
import CardLibro from './components/cardLibro.jsx'
import Benvenuto from './components/benvenuto.jsx'

function App() {
  const [libri, setLibri] = useState(fantasy)

  const ordinaTitolo = () => {
    setLibri([...libri].sort((a, b) => a.title.localeCompare(b.title)))
  }

  const prezzoCrescente = () => {
    setLibri([...libri].sort((a, b) => a.price - b.price))
  }

  const prezzoDecrescente = () => {
    setLibri([...libri].sort((a, b) => b.price - a.price))
  }
  return (
    <>

      <Navbar />

      <main className="container mt-4">
        <Benvenuto
          titolo={ordinaTitolo}
          crescente={prezzoCrescente}
          decrescente={prezzoDecrescente} />

        <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">

          {libri.map((libro) => (
            <div className="col" key={libro.asin}>
              <CardLibro libro={libro} />
            </div>
          ))}

        </div>
      </main>
    </>
  )
}

export default App
