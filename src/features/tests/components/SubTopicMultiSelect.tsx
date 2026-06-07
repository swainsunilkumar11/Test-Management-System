interface Props {
  subTopics: any[];
  selected: string[];
  onChange: (
    ids: string[]
  ) => void;
}

const SubTopicMultiSelect = ({
  subTopics,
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
      {subTopics.map(
        (subTopic) => (
          <label
            key={
              subTopic.id
            }
          >
            <input
              type="checkbox"
              checked={selected.includes(
                subTopic.id
              )}
              onChange={() =>
                toggle(
                  subTopic.id
                )
              }
            />

            {
              subTopic.name
            }
          </label>
        )
      )}
    </div>
  );
};

export default SubTopicMultiSelect;