import React, { type ChangeEvent } from "react";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ search, setSearch }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value);

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search Pokemon..."
        value={search}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;
