import { QuizContext } from "../context/quiz";
import { useContext } from "react";
import "./Perguntas.css"

const Perguntas = () => {
    const [quizState, dispatch] = useContext(QuizContext);

    const perguntaSelecionada = quizState.dados[quizState.perguntaAtual]
  return (
    <div id="perguntasCamp">
        <p className="etapaNumber">Pergunta {quizState.perguntaAtual + 1} de {quizState.dados.length}</p>
        <h3 className="subtitulo">{perguntaSelecionada.question}</h3>
        <p className="optionsWord">Opções:</p>

        <div className="questions">
          <p className="optionsWord">Resposta 1</p>
        </div>

        <button className="btnBegin" onClick={() => dispatch({tipo: "mudandoQuestion"})}>Começar</button>
    </div>
  )
}

export default Perguntas