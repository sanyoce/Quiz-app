import { useState } from "react";
import { questions } from "../data/questions";
import { Timer } from "../components/Timer";

export function Quiz({ onFinish, setScore }) {
  const [currentQuestions, setCurrentQuestion] = useState(0);
  const question = questions[currentQuestions];

  function handleAnswer(answer) {
    if (answer === question.correct) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestions + 1 >= questions.length) {
      onFinish();
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentQuestions + 1 >= questions.length) {
      onFinish();
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-1.5 ">
      <h1 className="text-4xl pb-10 text-white">
        Question number {currentQuestions + 1}
      </h1>
      <p className="text-5xl pb-10 text-slate-400">{question.question}</p>
      <div className="flex flex-col gap-4 ">
        {question.answers.map((answer, index) => (
          <button
            onClick={() => handleAnswer(answer)}
            key={index}
            className="text-2xl text-slate-50 hover:text-blue-500 border border-slate-100 bg-blue-500 hover:bg-slate-200 transition rounded-2xl shadow-sm p-6"
          >
            {answer}
          </button>
        ))}
      </div>
      <Timer
        duration={10000}
        key={currentQuestions}
        onTimeUp={handleNext}
      />
    </div>
  );
}
