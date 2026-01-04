import React from "react";
import { MapPin, Search } from "lucide-react";

function SearchBar({
  searchInput,
  results,
  onSearchChange,
  onCitySelect,
}) {
  return (
    <div className="search-container">
      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search for a city..."
          value={searchInput}
          onChange={onSearchChange}
          className="search-input"
        />
      </div>

      {results.length > 0 && (
        <ul className="autocomplete-list">
          {results.map((c) => (
            <li key={c.id} onClick={() => onCitySelect(c)}>
              <MapPin size={16} />
              <span>
                {c.name}, {c.country}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
