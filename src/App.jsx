import React from "react";
import Quiz from "./Quiz";
import "./App.scss";

function App() {
    const questions = [
        {
            question: "Какой язык используется в React?",
            answers: ["Python", "JavaScript", "C++", "Java"],
            correctAnswer: "JavaScript",
        },
        {
            question: "Что такое JSX?",
            answers: [
                "Язык программирования",
                "Расширение синтаксиса JavaScript",
                "База данных",
                "Система контроля версий",
            ],
            correctAnswer: "Расширение синтаксиса JavaScript",
        },
        {
            question: "Какой хук используется для состояния в функциональных компонентах?",
            answers: ["useState", "useEffect", "useContext", "useReducer"],
            correctAnswer: "useState",
        },
        {
            question: "Какой командой создают новое React-приложение?",
            answers: [
                "npm create react-app",
                "npm start",
                "npm run build",
                "npm install react",
            ],
            correctAnswer: "npm create react-app",
        },
        {
            question: "Кто разработал React?",
            answers: ["Google", "Facebook", "Microsoft", "Apple"],
            correctAnswer: "Facebook",
        },
    ];

    return (
        <div className="app">
            <h1>Викторина</h1>
            <Quiz questions={questions} />
        </div>
    );
}

export default App;
