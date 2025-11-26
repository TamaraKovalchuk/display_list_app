import React from 'react';
import { UI_STRINGS } from '../../../constants';

interface SearchSectionProps {
  searchText: string;
  onSetSearchText: (text: string) => void;
  onClearSearch: () => void;
}

const SearchSection: React.FC<SearchSectionProps> = ({
  searchText,
  onSetSearchText,
  onClearSearch
}) => {
  return (
    <div className="search-section">
      <label>{UI_STRINGS.SEARCH_LABEL}</label>
      <input
        type="text"
        placeholder={UI_STRINGS.SEARCH_PLACEHOLDER}
        value={searchText}
        onChange={e => onSetSearchText(e.target.value)}
        className="search-input"
      />
      {searchText && (
        <button 
          onClick={onClearSearch}
          className="btn-clear"
          title={UI_STRINGS.CLEAR_SEARCH}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchSection;
