interface Props {
  question: any;
  index: number;
}

const QuestionPreview = ({
  question,
  index,
}: Props) => {
  return (
    <div
      style={{
        border:
          "1px solid #ddd",
        padding: "10px",
        marginBottom:
          "12px",
      }}
    >
      <h4>
        Q{index + 1}
      </h4>

      <p>
        {
          question.question
        }
      </p>

      <ol>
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
      </ol>

      <p>
        Correct:
        {
          question.correct_option
        }
      </p>
    </div>
  );
};

export default QuestionPreview;