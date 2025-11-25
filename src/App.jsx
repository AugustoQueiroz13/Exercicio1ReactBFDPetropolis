import React, { useState } from 'react'
import { PainelContador } from './components/PainelContador'
import { PainelMensagem } from './components/PainelMensagem';

export default function App() {
  const[contador, setContador] = useState(2);
  const[mensagem, setMensagem] = useState("");

  const handleDobrar = () => setContador((prev) => prev * 2);

// Lógica da Mensagem
const handleMensagem = (e) => setMensagem(e.target.value);

const inveerterMensagemLoop = () => {
  let textoInvertido = "";
  for (let i =mensagem.length - 1; i >= 0; i--) {
    textoInvertido += mensagem[i];
  }
  setMensagem(textoInvertido);
};
  return (
    <div>
      <h1>Exercicio useState</h1>
      <PainelContador contador={contador} onDobrar={handleDobrar}/>
      <PainelMensagem onAlterarMensagem={handleMensagem} mensagem={mensagem}
      onInverterLoop={inveerterMensagemLoop}
      />
    </div>
  )
}

