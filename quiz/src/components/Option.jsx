import "./Option.css"

const Option = ({opcao, selectAnswer, resposta}) => {
  return (
    <div id="respostasCamp">
        <p className="optionsWord opcaoWord" onClick = {() => selectAnswer()}>{opcao}</p>
    </div>
  )
}

export default Option