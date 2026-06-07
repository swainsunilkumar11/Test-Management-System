interface Props {
  topics: any[];
  selected: string[];
  onChange: (
    ids: string[]
  ) => void;
}

const TopicMultiSelect = ({
  topics,
  selected,
  onChange,
}: Props) => {
  const toggle = (
    id: string
  ) => {
    if (
      selected.includes(id)
    ) {
      onChange(
        selected.filter(
          (x) => x !== id
        )
      );
    } else {
      onChange([
        ...selected,
        id,
      ]);
    }
  };

  return (
    <div>
      {topics.map((topic) => (
        <label
          key={topic.id}
        >
          <input
            type="checkbox"
            checked={selected.includes(
              topic.id
            )}
            onChange={() =>
              toggle(topic.id)
            }
          />

          {topic.name}
        </label>
      ))}
    </div>
  );
};

export default TopicMultiSelect;