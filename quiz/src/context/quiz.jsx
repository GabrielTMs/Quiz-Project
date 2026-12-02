import { createContext, useReducer } from "react";

// O QuizContext será exportado e importado nos componentes que serão utilizados, já o QuizProvider será o provedor e colocaremos esse provedor no main.jsx

// Em outras palavras o provider é onde eu provenho o contexto e o context é onde eu consumo. Então colocamos o provider no main.jsx para prover o context para os componentes 

import dados from "../../data/dados";

const estagiosQuiz = ["Comeco", "Meio", "Fim"]

// Abaixo depois de estagio tem o item dados, que é importado da pasta dados.js que tem dentro os itens(que são as perguntas)

const estagioAtual = {
    estagio: estagiosQuiz[0],
    dados,
    perguntaAtual: 0,
    pontuacao: 0,
    answerSelected: false,
}


const mudandoEstagios = (state, mudandoState) => {
    switch(mudandoState.tipo) {
        case "key_teste":
        return {
            ...state,
            estagio: estagiosQuiz[1]
        };

        case "reordenandoPerguntas":
            const reordenando = dados.sort(() => {
                return Math.random() - 0.5;
            })
            return {
                ...state,
                dados: reordenando,
            };

        case "mudandoQuestion":
            const avancando = state.perguntaAtual + 1;
            let fimJogo = false;

            if(!dados[avancando]) {
                fimJogo = true;
            }
            
            return {
                ...state,
                perguntaAtual: avancando,
                estagio: fimJogo ? estagiosQuiz[2] : state.estagio
            }

        case "FimJogo":
            
            return estagioAtual;

        default:
            return state;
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