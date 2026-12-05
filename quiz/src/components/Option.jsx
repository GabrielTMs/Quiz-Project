import "./Option.css"

import { QuizContext } from "../context/quiz"
import { useContext } from "react"

const Option = ({opcao, selectAnswer, resposta}) => {

  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <div id="respostasCamp">
        <p className={`optionsWord opcaoWord ${quizState.answerSelected && opcao === resposta ? "correto" : ""}
        ${quizState.answerSelected && opcao !== resposta ? "errado" : ""}`} 
        onClick = {() => selectAnswer()}>{opcao}</p>
    </div>
  )
}

export default Option