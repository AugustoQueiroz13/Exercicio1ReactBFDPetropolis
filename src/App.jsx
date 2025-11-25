import React, { useState } from 'react'
import { PainelContador } from './components/PainelContador'

export default function App() {
  const[contador, setContador] = useState(2);

  const handleDobrar = () => setContador((prev) => prev * 2);

  return (
    <div>
      <h1>Exercicio useState</h1>
      <PainelContador contador={contador} onDobrar={handleDobrar}/>
    </div>
  )
}

