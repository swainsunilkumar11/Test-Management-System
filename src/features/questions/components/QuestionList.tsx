
import type { Question } from "../types/question.types";
import QuestionCard from "./QuestionCard";

interface Props {
  questions: Question[];

  onDelete: (
    index: number
  ) => void;
}

const QuestionList = ({
  questions,
  onDelete,
}: Props) => {
  return (
    <>
      {questions.map(
        (
          question,
          index
        ) => (
          <QuestionCard
            key={index}
            question={
              question
            }
            index={index}
            onDelete={
              onDelete
            }
          />
        )
      )}
    </>
  );
};

export default QuestionList;