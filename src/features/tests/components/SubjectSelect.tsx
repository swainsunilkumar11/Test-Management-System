interface Props {
  subjects: any[];
  value: string;
  onChange: (
    value: string
  ) => void;
}

const SubjectSelect = ({
  subjects,
  value,
  onChange,
}: Props) => {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
    >
      <option value="">
        Select Subject
      </option>

      {subjects.map((item) => (
        <option
          key={item.id}
          value={item.id}
        >
          {item.name}
        </option>
      ))}
    </select>
  );
};

export default SubjectSelect;