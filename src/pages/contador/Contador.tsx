import { useState } from "react";

function Contador() {
  // variavel
  // let contador: number = 0;
  const [contador,setContador] = useState(0); // hook faz a conexão com react

  // função para positivar
  function incrementar(){
    // contador++; 
    // console.log(contador)
    setContador(contador + 1)
    
  }
  // função para negativar
  function decrementar(){
    setContador(contador - 1)
  }

  return (
    <div>
      <h1>Componente Contador</h1>
      <p>Contador: {contador}</p>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={decrementar}>Decrementar</button>
    </div>
  )
}

export default Contador