import React from 'react';
import { SortKey, SortOrder, UI_STRINGS } from '../../../constants';

interface SortSectionProps {
  sortKey: SortKey;
  sortOrder: SortOrder;
  onSort: (key: SortKey) => void;
  onClearSort: () => void;
}

const SortSection: React.FC<SortSectionProps> = ({
  sortKey,
  sortOrder,
  onSort,
  onClearSort
}) => {
  return (
    <div className="sort-section">
      <label>{UI_STRINGS.SORT_LABEL}</label>
      <div className="sort-buttons">
        <button 
          onClick={() => onSort("name")}
          className={`btn-sort ${sortKey === "name" ? "active" : ""}`}
        >
          {UI_STRINGS.SORT_NAME} {sortKey === "name" ? (sortOrder === "asc" ? UI_STRINGS.SORT_ASC_ICON : UI_STRINGS.SORT_DESC_ICON) : ""}
        </button>
        <button 
          onClick={() => onSort("lastName")}
          className={`btn-sort ${sortKey === "lastName" ? "active" : ""}`}
        >
          {UI_STRINGS.SORT_LASTNAME} {sortKey === "lastName" ? (sortOrder === "asc" ? UI_STRINGS.SORT_ASC_ICON : UI_STRINGS.SORT_DESC_ICON) : ""}
        </button>
        {sortKey && (
          <button 
            onClick={onClearSort}
            className="btn-clear"
            title={UI_STRINGS.SORT_RESET_TITLE}
          >
            {UI_STRINGS.CLEAR_BUTTON}
          </button>
        )}
      </div>
    </div>
  );
};

export default SortSection;
