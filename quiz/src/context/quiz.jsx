import { createContext, useReducer } from "react";

// O QuizContext será exportado e importado nos componentes que serão utilizados, já o QuizProvider será o provedor e colocaremos esse provedor no main.jsx

// Em outras palavras o provider é onde eu provenho o contexto e o context é onde eu consumo. Então colocamos o provider no main.jsx para prover o context para os componentes 

import dados from "../../data/dados";

const estagiosQuiz = ["Comeco", "Meio", "Fim"]

const estagioAtual = {
    estagio: estagiosQuiz[0],
    dados
}


const mudandoEstagios = (acao, estagioAtual) => {
    switch(acao.tipo) {
        case "key_teste":
        return estagioAtual;

        default:
            return estagioAtual;
    }
}

 
export const QuizContext = createContext()

export const QuizProvider = ({children}) => {

    // O primeiro valorInicial tem um value só pra testar se esta funcionando. Para testar podemos exportar e importar para o arquivo Home.jsx o useContext e QuizContext

    //const valorInicial = {nome: "Quiz"};

    // A outra variável valorInicial abaixo é só para deixar sem erro no site, é feito antes de fazermos o reducer 

    //const valorInicial = {};

    const valorInicial = useReducer(mudandoEstagios, estagioAtual);

    return <QuizContext.Provider value={valorInicial}>{children}</QuizContext.Provider>
}