import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import '../styles/SearchBar.css';

const SearchBar = () => {
  const { 
    searchTerm, 
    setSearchTerm, 
    selectedSpecialization, 
    setSelectedSpecialization,
    specializations 
  } = useApp();

  return (
    <div className="search-bar">
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search doctors by name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <select
          value={selectedSpecialization}
          onChange={(e) => setSelectedSpecialization(e.target.value)}
          className="specialization-filter"
        >
          <option value="">All Specializations</option>
          {specializations.map(spec => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;