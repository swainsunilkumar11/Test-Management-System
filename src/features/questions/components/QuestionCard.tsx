import type { Question } from "../types/question.types";


interface Props {
  question: Question;

  index: number;

  onDelete: (
    index: number
  ) => void;
}

const QuestionCard = ({
  question,
  index,
  onDelete,
}: Props) => {
  return (
    <div
      style={{
        border:
          "1px solid #ddd",
        padding: "12px",
        marginBottom:
          "10px",
      }}
    >
      <h4>
        Question {index + 1}
      </h4>

      <p>
        {
          question.question
        }
      </p>

      <ul>
        <li>
          {
            question.option1
          }
        </li>
        <li>
          {
            question.option2
          }
        </li>
        <li>
          {
            question.option3
          }
        </li>
        <li>
          {
            question.option4
          }
        </li>
      </ul>

      <p>
        Correct:
        {
          question.correct_option
        }
      </p>

      <button
        onClick={() =>
          onDelete(index)
        }
      >
        Delete
      </button>
    </div>
  );
};

export default QuestionCard;