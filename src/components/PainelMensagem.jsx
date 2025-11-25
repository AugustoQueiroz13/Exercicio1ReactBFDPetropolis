import React from 'react'
import { CampoInput } from './CampoInput'
import { Button } from './Button'

export function PainelMensagem({mensagem, onAlterarMensagem, onInverterTexto, onInverterLoop}) {
return (
    <div>
        <h2>Bem-vindo ao Painel de Mensagens!</h2>
        <CampoInput placeholder="Digite sua mensagem aqui" onChange={onAlterarMensagem} />
        <Button onClick={onInverterTexto}>Inverter Texto</Button>
        <Button onClick={onInverterLoop}>Inverter com Loop</Button>
        <p> Sua Mensagem: {mensagem}</p>
    </div>
)
}

