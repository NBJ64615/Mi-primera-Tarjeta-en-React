import { useState } from 'react'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const [cantidad, setCantidad] = useState(1)

  const handleCantidadChange = (e) => {
    let value = parseInt(e.target.value, 10)
    if (isNaN(value)) value = 0
    if (value < 0) value = 0
    setCantidad(value)
  }

  return (
    <div className="app-container">
      <Header nombreTienda="Tienda Estrella" eslogan="¡Los mejores precios!" />
      
      <div className="quantity-input">
        <label htmlFor="cantidad">Cantidad:</label>
        <input
          type="number"
          id="cantidad"
          min="0"
          value={cantidad}
          onChange={handleCantidadChange}
        />
      </div>

      <ProductCard cantidad={cantidad} />
    </div>
  )
}

export default App