interface Props {
  register: any;
}

const MarkingScheme = ({
  register,
}: Props) => {
  return (
    <div className="marking-grid">
      <div>
        <label>
          Wrong Answer
        </label>

        <input
          type="number"
          {...register(
            "wrong_marks"
          )}
        />
      </div>

      <div>
        <label>
          Unattempted
        </label>

        <input
          type="number"
          {...register(
            "unattempt_marks"
          )}
        />
      </div>

      <div>
        <label>
          Correct Answer
        </label>

        <input
          type="number"
          {...register(
            "correct_marks"
          )}
        />
      </div>
    </div>
  );
};

export default MarkingScheme;