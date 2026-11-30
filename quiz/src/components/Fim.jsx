import "./Fim.css"
import { useContext } from "react"
import { QuizContext } from "../context/quiz"

const Fim = () => {

  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <div id="FimCampo">
        <h1 className="titleEnd">Fim de jogo</h1>
        <p className="pontuacao">Pontuação: {quizState.pontuacao}</p>
        <p className="optionsWord">Acertou x de y perguntas.</p>
        <button className="btnBegin" onClick={() => dispatch({tipo: "FimJogo"})}>Começar</button>
    </div>
  )
}

export default Fim