import React from 'react'
import { Button } from './Button'

export function PainelContador({ contador, onDobrar }) {
  return (
    <div>
        <h2>Contador de Clicks</h2>
        <p>Valor atual: {contador}</p>
        <Button onClick={onDobrar}>Dobrar</Button>
    </div>
  )
}

