import './App.css'

import Home from "./components/Home.jsx"

import Perguntas from './components/Perguntas.jsx'

import Fim from "./components/Fim.jsx"

import { QuizContext } from './context/quiz.jsx';
import { useContext, useEffect } from 'react';

function App() {

   const [quizState, dispatch] = useContext(QuizContext);
   
   console.log(quizState);

   useEffect(() => {
    //useEffect para embaralhar as perguntas do Perguntas.jsx
    dispatch({tipo: "reordenandoPerguntas"});
   }, [])

  return (
    <div className='campoContent'>
      <h1 className='welcomeTitle'>Quiz de linguagem</h1>
      {quizState.estagio === "Comeco" && <Home/>}
      {quizState.estagio === "Meio" && <Perguntas/>}
      {quizState.estagio === "Fim" && <Fim/>}
    </div>
  )
}

export default App
