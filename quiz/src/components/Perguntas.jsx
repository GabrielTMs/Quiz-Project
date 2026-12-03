import { QuizContext } from "../context/quiz";
import { useContext } from "react";
import "./Perguntas.css"

import Option from './Option.jsx';

const Perguntas = () => {
    const [quizState, dispatch] = useContext(QuizContext);

    // Abaixo a variável perguntaSelecionada é a que associa o número do item perguntaAtual, ao item question (ás perguntas) e quando clicar no button com dispatch("mudandoQuestion"), o mudandoQuestion é um case no quiz.jsx que fará uma soma de +1 toda vez que clicar naquele button e pelo fato de perguntaAtual estar associada ao item dados que é o arquivo coms as perguntas e opções que são carregadas no arquivo quiz.jsx e como colocamos a variável (perguntaSelecionada) que associa os números do item perguntaAtual com o arquivo dados e colocamos o nome da variável .question (perguntaSelecionada.question), isso fará com que escolha as perguntas em numeração (Pois, lembrando, que os itens de uma array podem ser percorridos de forma numérica)

    const perguntaSelecionada = quizState.dados[quizState.perguntaAtual]

    // Função abaixo para resposta selecionada no arquivo option que é onde aparecem as respostas

    const selectFunction = (opcao) => {
      console.log(opcao)
      dispatch({
        tipo: "Checagem_resposta",
        check: {answer: perguntaSelecionada.answer, opcao}
      });
    }
  return (
    <div id="perguntasCamp">

        <p className="etapaNumber">Pergunta {quizState.perguntaAtual + 1} de {quizState.dados.length}</p>

        <h3 className="subtitulo">{perguntaSelecionada.question}</h3>
        <p className="optionsWord">Opções:</p>

        {/* Abaixo o argumento opcao desse arquivo sera o que substituirá o argumento do arquivo Option que também é chamado opcao (por questão didática) */}

        <div className="questions">
          {perguntaSelecionada.options.map((opcao) => (
            <Option 
            opcao={opcao} 
            key={opcao} 
            resposta= {perguntaSelecionada.answer} 
            selectAnswer= {() => selectFunction(opcao)}
            />
          ))}
        </div>

        {quizState.answerSelected && (
          <button className="btnBegin" onClick={() => dispatch({tipo: "mudandoQuestion"})}>Continuar</button>
        )}
    </div>
  )
}

export default Perguntas