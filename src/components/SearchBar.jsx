import { useState, useEffect, useCallback } from 'react';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import api from '../utils/api';

const SearchBar = ({ onSearchResults }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = useCallback(async () => {
    if (searchTerm.trim() === '') return;

    setIsSearching(true);
    try {
      const response = await api.get(`/products/?search=${encodeURIComponent(searchTerm)}`);
      const results = response.data.results || response.data;
      setSearchResults(results);
      setShowResults(true);
      onSearchResults(results);
    } catch (error) {
      console.error('Error searching products:', error);
      setSearchResults([]);
      onSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [onSearchResults, searchTerm]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        handleSearch();
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [handleSearch, searchTerm]);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleResultClick = (result) => {
    onSearchResults([result]);
    setShowResults(false);
    setSearchTerm(result.name);
  };

  return (
    <div className="relative">
      <div className="flex items-center">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Search drills, saws, grinders, pumps..."
          className="flex-grow px-2 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center"
          disabled={isSearching}
        >
          {isSearching ? (
            <FaSpinner className="animate-spin mr-1" />
          ) : (
            <FaSearch className="mr-1" />
          )}
          {isSearching ? 'Searching...' : ''}
        </button>
      </div>
      {showResults && (
        <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 search-results">
          {searchResults.map((result) => (
            <div
              key={result.id}
              className="p-2 hover:bg-gray-100 cursor-pointer search-result-item"
              onClick={() => handleResultClick(result)}
            >
              {result.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
