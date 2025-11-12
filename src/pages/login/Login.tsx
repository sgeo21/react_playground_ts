import { useState } from "react";
import Home from "../home/Home";

function Login() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <>
    {/* faz com que o componente só seja acessado com o loggin */}
      {
        isLogged? (
          <Home
            titulo = "Título da postagem"
            texto = "Texto da postagem"
          />
        ):(
          <div>
            <h1>Componente Login</h1>
            <button onClick ={()=> setIsLogged(true)}>Entrar</button>
          </div>
        )
      }

    </>

  )
}

export default Login