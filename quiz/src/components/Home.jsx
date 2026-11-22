import "./Home.css"

import HomeSvg from "../img/quiz.svg"


const Home = () => {
  return (
    <div id="homeCamp">
        <h2 className="subtituloHome">Seja bem-vindo</h2>
        <p className="pHome">Clique no botão abaixo para começar:</p>
        <button className="btnBegin">Começar</button>
        <img src={HomeSvg} alt="Imagem Home" id="ImagemHome" />
    </div>
  )
}

export default Home