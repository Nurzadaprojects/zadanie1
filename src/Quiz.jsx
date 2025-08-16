import React, { useState } from "react";
import "./Quiz.scss";

export default function Quiz({ questions }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [isCorrect, setIsCorrect] = useState(null);
    const [showNext, setShowNext] = useState(false);

    const currentQuestion = questions[currentIndex];

    const handleAnswerClick = (answer) => {
        if (answer === currentQuestion.correctAnswer) {
            setIsCorrect(true);
            setScore(score + 1);
        } else {
            setIsCorrect(false);
        }
        setShowNext(true);
    };

    const handleNextQuestion = () => {
        setIsCorrect(null);
        setShowNext(false);
        setCurrentIndex(currentIndex + 1);
    };

    return (
        <div className="quiz">
            {currentIndex < questions.length ? (
                <>
                    <h2>{currentQuestion.question}</h2>
                    <div className="answers">
                        {currentQuestion.answers.map((answer, index) => (
                            <button
                                key={index}
                                className="answer-btn"
                                onClick={() => handleAnswerClick(answer)}
                                disabled={showNext}
                            >
                                {answer}
                            </button>
                        ))}
                    </div>

                    {isCorrect === true && <p className="correct">ПРАВИЛЬНО!</p>}
                    {isCorrect === false && <p className="wrong">НЕПРАВИЛЬНО!</p>}

                    {showNext && (
                        <button className="next-btn" onClick={handleNextQuestion}>
                            Следующий вопрос
                        </button>
                    )}
                </>
            ) : (
                <h2 className="result">
                    Вы набрали {score} из {questions.length} баллов 🎉
                </h2>
            )}
        </div>
    );
}
