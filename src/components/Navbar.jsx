import { useState, useCallback, useEffect, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { debounce } from 'lodash';
import { useCart } from '../context/CartContext';
import Designer from '../assets/Designer.png';
import api from '../utils/api';

const CategoryItem = memo(({ category, handleCategoryClick }) => (
  <div className="relative group">
    <button
      onClick={() => handleCategoryClick(category)}
      className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors flex items-center"
    >
      {category.name}
      {category.subcategories && category.subcategories.length > 0 && (
        <FaChevronDown className="ml-1 h-2.5 w-2.5" />
      )}
    </button>
    {category.subcategories && category.subcategories.length > 0 && (
      <div className="absolute left-0 mt-1 w-48 rounded-lg shadow-lg bg-white ring-1 ring-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        <div className="py-1">
          {category.subcategories.map((subcat) => (
            <button
              key={subcat.id}
              onClick={() => handleCategoryClick(subcat)}
              className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              {subcat.name}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
));

const Navbar = memo(({ initialCategories }) => {
  const [categories, setCategories] = useState(initialCategories || []);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const navigate = useNavigate();
  const { cart } = useCart();

  const fetchCategories = useCallback(async () => {
    if (!initialCategories) {
      try {
        const response = await api.get('/categories/');
        const categoriesData = Array.isArray(response.data)
          ? response.data
          : (response.data.results || []);

        const topLevelCategories = categoriesData.filter(cat => !cat.parent);
        const categoriesWithShop = [
          { id: 'shop', name: 'Shop', link: '/products' },
          ...topLevelCategories
        ];
        setCategories(categoriesWithShop);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }
  }, [initialCategories]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const debouncedSearch = useCallback(
    debounce(async (query) => {
      if (query.trim()) {
        try {
          const response = await api.get(`/products/?search=${query}`);
          setSearchResults(response.data.results || []);
          setShowSearchResults(true);
        } catch (error) {
          console.error('Error searching products:', error);
          setSearchResults([]);
          setShowSearchResults(false);
        }
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    }, 300),
    []
  );

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
    debouncedSearch(e.target.value);
  }, [debouncedSearch]);

  const handleCategoryClick = useCallback((category) => {
    if (category.id === 'shop') {
      navigate('/products');
    } else {
      navigate(`/category/${category.id}/${encodeURIComponent(category.name)}`);
    }
    setIsMobileMenuOpen(false);
  }, [navigate]);

  const handleSearchItemClick = (productId) => {
    navigate(`/products/${productId}`);
    setShowSearchResults(false);
    setSearchQuery('');
    setIsSearchModalOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchModalOpen(false);
    }
  };

  const toggleCategory = (categoryId) => {
    setOpenCategory(openCategory === categoryId ? null : categoryId);
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo + nav links */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src={Designer} alt="MACDs Fashion" className="h-8 w-auto mr-2" />
              <span className="text-lg font-bold text-gray-900 tracking-tight">MACDs</span>
            </Link>
            <div className="hidden md:flex ml-10 items-center space-x-1">
              {categories.map((category) => (
                <CategoryItem key={category.id} category={category} handleCategoryClick={handleCategoryClick} />
              ))}
              <Link
                to="/about-us"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                About
              </Link>
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
              aria-label="Search"
            >
              <FaSearch className="h-4 w-4" />
            </button>
            <Link
              to="/cart"
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors relative"
              aria-label="View cart"
            >
              <FaShoppingCart className="h-4 w-4" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gray-900 text-white rounded-full w-4 h-4 text-[10px] font-medium flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="text-lg font-bold text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>
                MACDs
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 hover:text-gray-900">
                <FaTimes className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1">
              {categories.map((category) => (
                <div key={category.id}>
                  <button
                    className="flex justify-between items-center w-full px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                    onClick={() => {
                      if (category.subcategories && category.subcategories.length > 0) {
                        toggleCategory(category.id);
                      } else {
                        handleCategoryClick(category);
                      }
                    }}
                  >
                    {category.name}
                    {category.subcategories && category.subcategories.length > 0 && (
                      <FaChevronDown className={`h-3 w-3 text-gray-400 transition-transform duration-200 ${openCategory === category.id ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                  {category.subcategories && category.subcategories.length > 0 && openCategory === category.id && (
                    <div className="pl-4 space-y-1">
                      {category.subcategories.map((subcat) => (
                        <button
                          key={subcat.id}
                          className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                          onClick={() => handleCategoryClick(subcat)}
                        >
                          {subcat.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/about-us"
                className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <Link
                to="/cart"
                className="flex items-center gap-3 px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaShoppingCart className="h-4 w-4" />
                Cart
                {cartItemCount > 0 && (
                  <span className="bg-gray-900 text-white rounded-full px-2 py-0.5 text-xs font-medium">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search modal */}
      {isSearchModalOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/20" onClick={() => setIsSearchModalOpen(false)} />
          <div className="fixed inset-x-0 top-0 z-50 bg-white shadow-lg">
            <div className="max-w-2xl mx-auto p-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button
                  type="button"
                  onClick={() => setIsSearchModalOpen(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="h-4 w-4" />
                </button>
              </form>
              {showSearchResults && (
                <div className="mt-2 max-h-72 overflow-y-auto border-t border-gray-100">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <div
                        key={result.id}
                        className="flex items-center gap-3 py-3 px-2 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors"
                        onClick={() => handleSearchItemClick(result.id)}
                      >
                        <img src={result.image} alt={result.name} className="w-10 h-10 object-cover rounded" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{result.name}</p>
                          <p className="text-xs text-gray-500">KES {result.price}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-4 text-sm text-gray-500 text-center">No results found</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
});

export default Navbar;
