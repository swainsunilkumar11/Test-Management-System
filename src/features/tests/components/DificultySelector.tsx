interface Props {
  register: any;
}

const DifficultySelector = ({
  register,
}: Props) => {
  return (
    <div>
      <label>
        Test Difficulty
      </label>

      <div className="difficulty-group">
        <label>
          <input
            type="radio"
            value="easy"
            {...register(
              "difficulty"
            )}
          />
          Easy
        </label>

        <label>
          <input
            type="radio"
            value="medium"
            {...register(
              "difficulty"
            )}
          />
          Medium
        </label>

        <label>
          <input
            type="radio"
            value="hard"
            {...register(
              "difficulty"
            )}
          />
          Difficult
        </label>
      </div>
    </div>
  );
};

export default DifficultySelector;