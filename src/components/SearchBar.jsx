import { Search, MapPin, LayoutGrid, Compass } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

export default function SearchBar({ onSearch, compact = false }) {
  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ title, country, category });
    } else {
      const params = new URLSearchParams();
      if (title) params.set("title", title);
      if (country) params.set("country", country);
      if (category) params.set("category", category);
      navigate(`/jobs?${params.toString()}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className={`search-bar ${compact ? "search-bar--compact" : ""}`}>
      <div className="search-bar__field">
        <Search size={16} className="search-bar__icon" />
        <input
          type="text"
          placeholder="Job title, keyword..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-bar__input"
        />
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <Compass size={16} className="search-bar__icon" />
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="search-bar__select"
        >
          <option value="">All Countries</option>
          <option value="UAE">Dubai, UAE</option>
          <option value="Singapore">Singapore</option>
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <LayoutGrid size={16} className="search-bar__icon" />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="search-bar__select"
        >
          <option value="">All Categories</option>
          <option value="Construction">Construction</option>
          <option value="Hospitality">Hospitality</option>
          <option value="Driving">Driving</option>
          <option value="Warehouse & Logistics">Warehouse & Logistics</option>
          <option value="Technical">Technical</option>
          <option value="Security">Security</option>
          <option value="Healthcare">Healthcare</option>
          <option value="General Workers">General Workers</option>
        </select>
      </div>

      <button onClick={handleSearch} className="search-bar__btn">
        <Search size={18} />
        <span>Search</span>
      </button>
    </div>
  );
}
