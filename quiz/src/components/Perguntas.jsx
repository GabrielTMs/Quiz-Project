import { QuizContext } from "../context/quiz";
import { useContext } from "react";

const Perguntas = () => {
    const [quizState, dispatch] = useContext(QuizContext);

    const perguntaSelecionada = quizState.dados[quizState.perguntaAtual]
  return (
    <div>
        <p>Pergunta {quizState.perguntaAtual + 1} de {quizState.dados.length}</p>
        <h3>{perguntaSelecionada.question}</h3>
        <p className="optionsWord">Opções</p>
    </div>
  )
}

export default Perguntas