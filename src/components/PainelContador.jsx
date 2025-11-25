import React from 'react'
import { Button } from './Button'

export function PainelContador({ contador, onDobrar, onDiminuir, onDiminuirSeguro, onAumentar }) {
  return (
    <div>
        <h2>Contador de Clicks</h2>
        <p>Valor atual: {contador}</p>
        <Button onClick={onDobrar}>Dobrar</Button>
        <Button onClick={onAumentar}>Aumentar</Button>
        <Button onClick={onDiminuir} disabled={contador ===0}>Diminuir</Button>
        <Button onClick={onDiminuirSeguro}>Diminuir Seguro</Button>
    </div>
  )
}

