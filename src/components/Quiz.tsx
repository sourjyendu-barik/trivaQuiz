import React from "react";
import Options from "./Options";

import type { QuizQuestion, OptionClickHandler } from "../types/types";
interface quizProps {
  quizDetails: QuizQuestion;
  onClickOption: OptionClickHandler;
  totalQuestion: number;
  currentQuestion: number;
}

const Quiz: React.FC<quizProps> = ({
  quizDetails,
  onClickOption,
  currentQuestion,
  totalQuestion,
}) => {
  const options = [...quizDetails.incorrect_answers];
  const corretOptionIndex: number = Math.floor(
    Math.random() * options.length + 1,
  );
  options.splice(corretOptionIndex, 0, quizDetails.correct_answer);
  console.log(quizDetails);
  return (
    <div className="card border-0 shadow-sm p-4 p-md-5 mb-4">
      <span className="text-uppercase text-muted small fw-semibold mb-2 d-block">
        {quizDetails.category} • Question {currentQuestion + 1} of{" "}
        {totalQuestion}
      </span>
      <h3 className="fw-bold mb-4">{quizDetails.question}</h3>
      <Options options={options} onClickOption={onClickOption} />
    </div>
  );
};

export default Quiz;
