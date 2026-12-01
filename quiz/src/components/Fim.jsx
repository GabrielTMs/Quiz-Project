import "./Fim.css"
import { useContext } from "react"
import { QuizContext } from "../context/quiz"
import welldone from "../img/welldone.svg"

const Fim = () => {

  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <div id="FimCampo">
        <h1 className="titleEnd">Fim de jogo</h1>
        <p className="pontuacao">Pontuação: {quizState.pontuacao}</p>
        <p className="optionsWord extraSpace">Acertou x de y perguntas.</p>
        <button className="btnBegin" onClick={() => dispatch({tipo: "FimJogo"})}>Reiniciar</button>
        <img src={welldone} alt="" />
    </div>
  )
}

export default Fim