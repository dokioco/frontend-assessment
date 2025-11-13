import React, { type ChangeEvent } from "react";

interface SortSelectorProps {
  sortKey: "name" | "hp";
  sortOrder: "asc" | "desc";
  setSortKey: (key: "name" | "hp") => void;
  setSortOrder: (order: "asc" | "desc") => void;
}

const SortSelector: React.FC<SortSelectorProps> = ({
  sortKey,
  sortOrder,
  setSortKey,
  setSortOrder,
}) => {
  const handleSortKeyChange = (e: ChangeEvent<HTMLSelectElement>) =>
    setSortKey(e.target.value as "name" | "hp");

  const handleSortOrderChange = (e: ChangeEvent<HTMLSelectElement>) =>
    setSortOrder(e.target.value as "asc" | "desc");

  return (
    <div className="sort-container">
      <label>
        Sort by:
        <select value={sortKey} onChange={handleSortKeyChange}>
          <option value="name">Name</option>
          <option value="hp">HP</option>
        </select>
      </label>

      <label>
        Order:
        <select value={sortOrder} onChange={handleSortOrderChange}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </label>
    </div>
  );
};

export default SortSelector;
