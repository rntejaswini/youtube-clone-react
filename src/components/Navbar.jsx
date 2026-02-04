import { useState } from "react";
import "../styles/navbar.css";

export default function Navbar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value.trim());
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <header className="navbar">
      <div className="logo">
        <span className="yt-icon">▶</span>
        <span className="yt-text">YouTube</span>
      </div>

      <div className="search-box">
        <input
          placeholder="Search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
    </header>
  );
}
