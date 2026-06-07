interface Props {
  value: string;
  onChange: (
    value: string
  ) => void;
}

const SearchBar = ({
  value,
  onChange,
}: Props) => {
  return (
    <div className="search-wrapper">
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search test..."
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      />
    </div>
  );
};

export default SearchBar;