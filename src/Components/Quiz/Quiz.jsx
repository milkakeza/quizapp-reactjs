import { data } from "../../assets/data";
import { useState, useRef } from "react";
import "./Quiz.css";

const Quiz = () => {
  let [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);

  const option_array = [Option1, Option2, Option3, Option4];

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setLock(true);
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        option_array[question.ans - 1].current.classList.add("correct");
      }
    }
  };
  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(++index);
      setQuestion(data[index]);
      setLock(false);
      option_array.map((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
        return null;
      });
    }
  };
  const reset = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
  };
  return (
    <div className="h-screen bg-gradient-to-b from-[#D8C7FF] to-[#19006C] flex justify-center items-center">
      <div className="w-[640px] m-auto bg-white text-[#262626] flex flex-col gap-[20px] rounded-xl p-[50px]">
        <h1>Quiz App</h1>
        <hr className="h-[2px] border-none bg-[#707070]" />
        {result ? (
          <></>
        ) : (
          <>
            <h2 className="text-xl font-medium">
              {index + 1}. {question.question}
            </h2>
            <ul>
              <div>
                <li
                  ref={Option1}
                  onClick={(e) => {
                    checkAns(e, 1);
                  }}
                  className="flex items-center h-[70px] pl-[15px] border-[1px] border-solid border-[#686868] rounded-xl mb-[20px] text-20px cursor-pointer"
                >
                  {question.option1}
                </li>
                <li
                  ref={Option2}
                  onClick={(e) => {
                    checkAns(e, 2);
                  }}
                  className="flex items-center h-[70px] pl-[15px] border-[1px] border-solid border-[#686868] rounded-xl mb-[20px] text-20px cursor-pointer"
                >
                  {question.option2}
                </li>
                <li
                  ref={Option3}
                  onClick={(e) => {
                    checkAns(e, 3);
                  }}
                  className="flex items-center h-[70px] pl-[15px] border-[1px] border-solid border-[#686868] rounded-xl mb-[20px] text-20px cursor-pointer"
                >
                  {question.option3}
                </li>
                <li
                  ref={Option4}
                  onClick={(e) => {
                    checkAns(e, 4);
                  }}
                  className="flex items-center h-[70px] pl-[15px] border-[1px] border-solid border-[#686868] rounded-xl mb-[20px] text-20px cursor-pointer"
                >
                  {question.option4}
                </li>
              </div>
            </ul>
            <button
              onClick={next}
              className="m-auto w-[250px] h-[65px] border bg-[#553f9a] text-[#fff] text-[25px] font-[500] rounded-xl cursor-pointer"
            >
              Next
            </button>
            <div className="m-auto text-xl">
              {index + 1} of {data.length} questions
            </div>
          </>
        )}
        {result ? (
          <>
            <h2>
              You Scored {score} out of {data.length}
            </h2>
            <button
              onClick={reset}
              className="m-auto w-[250px] h-[65px] border bg-[#553f9a] text-[#fff] text-[25px] font-[500] rounded-xl cursor-pointer"
            >
              Reset
            </button>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Quiz;
