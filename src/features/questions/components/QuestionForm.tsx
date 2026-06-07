import { useForm } from "react-hook-form";
import type { Question } from "../types/question.types";


interface Props {
  onAdd: (
    question: Question
  ) => void;
}

const QuestionForm = ({
  onAdd,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<Question>();

  const onSubmit = (
    data: Question
  ) => {
    onAdd({
      ...data,
      type: "mcq",
    });

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit
      )}
    >
      <textarea
        placeholder="Question"
        {...register(
          "question",
          {
            required:
              true,
          }
        )}
      />

      <input
        placeholder="Option 1"
        {...register(
          "option1"
        )}
      />

      <input
        placeholder="Option 2"
        {...register(
          "option2"
        )}
      />

      <input
        placeholder="Option 3"
        {...register(
          "option3"
        )}
      />

      <input
        placeholder="Option 4"
        {...register(
          "option4"
        )}
      />

      <select
        {...register(
          "correct_option"
        )}
      >
        <option value="">
          Correct Answer
        </option>

        <option value="option1">
          Option 1
        </option>

        <option value="option2">
          Option 2
        </option>

        <option value="option3">
          Option 3
        </option>

        <option value="option4">
          Option 4
        </option>
      </select>

      <textarea
        placeholder="Explanation"
        {...register(
          "explanation"
        )}
      />

      <button
        type="submit"
      >
        Add Question
      </button>
    </form>
  );
};

export default QuestionForm;