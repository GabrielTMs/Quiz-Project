import "./Home.css"

import HomeSvg from "../img/quiz.svg"

import { QuizContext } from "../context/quiz"
import { useContext } from "react"


const Home = () => {

  // Importamos o QuizContext e useContext aqui e criamos rápidamente uma váriavel abaixo para usarmos o value do QuizContext.Provider ao utilizar o hook do react useContext e como esse é um componente que usaremos utilizamos o QuizContext (e não o QuizProvider)

  // Quando colocamos para aparecer no console do navegador, irá mostrar o value que criamos para testar no arquivo quiz.jsx (o value era nome: "Quiz", da variável valorInicial). Se mostrar quer dizer que está funcionando
  
  //const quizContext = useContext(QuizContext);
  
  //console.log(quizContext)

  // Abaixo com o quizState é basicamente a mesma ideia de quando utilizamos o useState, então o quizState pega os valores e o dispatch altera os valores

  const [quizState, dispatch] = useContext(QuizContext);
  
  console.log(quizState)

  return (
    <div id="homeCamp">
        <h2 className="subtituloHome">Seja bem-vindo</h2>
        <p className="pHome">Clique no botão abaixo para começar:</p>

        <button className="btnBegin" onClick={() => dispatch({type: "key_teste"})}>Começar</button>

        <img src={HomeSvg} alt="Imagem Home" id="ImagemHome" />
    </div>
  )
}

export default Home