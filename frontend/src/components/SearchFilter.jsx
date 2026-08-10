// src/components/SearchFilter.jsx
// Search bar + category dropdown, used on the Home page.

import { Search } from "lucide-react";

const CATEGORIES = ["Action", "Comedy", "Horror", "Romance", "Sci-Fi", "Drama", "Thriller", "Animation"];

const SearchFilter = ({ search, setSearch, category, setCategory }) => {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrapper">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchFilter;
