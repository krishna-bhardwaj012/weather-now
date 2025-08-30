import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const fetchSuggestions = async (value) => {
    setQuery(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=5`
    );
    const data = await res.json();

    if (data.results) {
      setSuggestions(data.results);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (name) => {
    setQuery(name);
    setSuggestions([]);
    onSearch(name);
  };

  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => fetchSuggestions(e.target.value)}
        placeholder="Enter city or village name..."
        className="w-full p-3 rounded-lg shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {suggestions.length > 0 && (
        <ul className="bg-white border border-gray-300 rounded-lg shadow-md mt-2">
          {suggestions.map((s) => (
            <li
              key={s.id}
              className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
              onClick={() => handleSelect(`${s.name}, ${s.country}`)}
            >
              {s.name}, {s.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
