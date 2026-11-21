import "./Home.css"

import HomeSvg from "../img/quiz.svg"


const Home = () => {
  return (
    <div id="homeCamp">
        <h2>Seja bem-vindo</h2>
        <p>Clique no botão abaixo para começar:</p>
        <img src={HomeSvg} alt="Imagem Home" id="ImagemHome" />
    </div>
  )
}

export default Home