function SearchBar({ searchTerm, onSearchChange }) {
  function handleChange(event) {
    onSearchChange(event.target.value);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      onSearchChange("");
    }
  }

  return (
    <div className="search-wrapper">
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        placeholder="Search projects by title or description"
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="search-input"
      />
      {searchTerm && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
