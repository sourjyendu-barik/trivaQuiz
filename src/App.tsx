import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Optional: Only if you need Bootstrap JavaScript components like dropdowns/modals

import Header from "./components/Header";
import "./App.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncQuizData } from "./Data/quizSlice";
// import { RootState, AppDispatch } from "./App/store";
import type { RootState } from "./App/store";
import type { AppDispatch } from "./App/store";
import Quiz from "./components/Quiz";
import Score from "./components/Score";
import type { OptionClickHandler } from "./types/types";
function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, error, status } = useSelector((state: RootState) => state.quiz);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  useEffect(() => {
    if (status === "idle") {
      dispatch(asyncQuizData());
    }
  }, [dispatch]);
  // console.log("quizdata", quizdata);
  //console.log(data, error, status);

  const totalQuestion: number = data?.length || 0;
  const handleOptionClick: OptionClickHandler = (selectedOption) => {
    const currentQuiz = data[currentQuestion];
    if (selectedOption === currentQuiz.correct_answer) {
      setScore((prev) => prev + 1);
    }
    setCurrentQuestion((prev) => prev + 1);
  };
  return (
    <>
      <Header
        title="Triva Quiz"
        totalQuestion={totalQuestion}
        currentQuestion={currentQuestion}
      />
      {status === "loading" && (
        <p className="text-center">Questions are loading......</p>
      )}
      {status === "error" && <p>{error}</p>}
      {/* <section className="py-3 px-2 container">
        {data.map((q) => (
          <Quiz quizDetails={q} score={score} />
        ))}
      </section> */}

      {status === "success" &&
        (currentQuestion < totalQuestion ? (
          <Quiz
            quizDetails={data[currentQuestion]}
            onClickOption={handleOptionClick}
            currentQuestion={currentQuestion}
            totalQuestion={totalQuestion}
          />
        ) : (
          <Score total={totalQuestion} obtained={score} />
        ))}
    </>
  );
}

export default App;
