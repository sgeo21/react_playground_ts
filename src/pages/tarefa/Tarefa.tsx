import { useEffect, useState } from "react";

// Criar Hook useEffect
function Tarefa() {

  const[completed, setCompleted] = useState (false);
  const[tarefa, setTarefa] = useState ('');

  useEffect ( () =>{
    if(completed){
      setTarefa('Parabéns você concluiu a tarefa!');
    }else{
      setTarefa("")
    }
  }, [completed])
  return (
    <div>
      <h1> Componente Tarefa</h1>
      <h2> {tarefa}</h2>
      <p>Conclua a tarefa</p>
      {/* <button onClick ={()=> setCompleted(true)}>Concluir tarefa</button> */}
      <button onClick ={()=> completed? setCompleted(false) : setCompleted(true)}>Concluir tarefa</button>
    </div>

  )
}

export default Tarefa