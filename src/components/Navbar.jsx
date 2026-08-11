import { useState, useCallback, useEffect, useMemo, useRef, memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaArrowRight,
  FaPhoneAlt,
  FaBolt,
  FaTint,
  FaIndustry,
  FaTools,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import sevcoLogo from '../assets/sevco-machinery-logo.webp';
import api from '../utils/api';
import { formatKes } from '../utils/format';
import { debounce } from '../utils/debounce';
import { SALES_PHONE_DISPLAY, SALES_TEL_HREF } from '../config/contact';

const getCategoryIcon = (name = '') => {
  const normalizedName = name.toLowerCase();
  if (normalizedName.includes('water') || normalizedName.includes('pump')) return FaTint;
  if (normalizedName.includes('power') || normalizedName.includes('electric')) return FaBolt;
  if (normalizedName.includes('workshop') || normalizedName.includes('industrial')) return FaIndustry;
  return FaTools;
};

const Navbar = memo(({ initialCategories }) => {
  const [categories, setCategories] = useState(initialCategories || []);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  const [isEquipmentMenuOpen, setIsEquipmentMenuOpen] = useState(false);
  const [equipmentCount, setEquipmentCount] = useState(null);
  const searchButtonRef = useRef(null);
  const desktopSearchRef = useRef(null);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { cart } = useCart();

  const fetchCategories = useCallback(async () => {
    if (!initialCategories) {
      try {
        const response = await api.get('/categories/');
        const categoriesData = Array.isArray(response.data)
          ? response.data
          : (response.data.results || []);

        const topLevelCategories = categoriesData.filter(cat => !cat.parent);
        setCategories(topLevelCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }
  }, [initialCategories]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    let isMounted = true;
    api.get('/products/?limit=1')
      .then((response) => {
        if (isMounted && Number.isFinite(Number(response.data?.count))) {
          setEquipmentCount(Number(response.data.count));
        }
      })
      .catch(() => setEquipmentCount(null));
    return () => {
      isMounted = false;
    };
  }, []);

  const debouncedSearch = useMemo(
    () => debounce(async (query) => {
      if (query.trim()) {
        try {
          const response = await api.get(`/products/?search=${encodeURIComponent(query)}`);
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

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!desktopSearchRef.current?.contains(event.target) && !isSearchModalOpen) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isSearchModalOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen && !isSearchModalOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsMobileMenuOpen(false);
      setIsSearchModalOpen(false);
      searchButtonRef.current?.focus();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, isSearchModalOpen]);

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
    setIsEquipmentMenuOpen(false);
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
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchModalOpen(false);
      setShowSearchResults(false);
    }
  };

  const toggleCategory = (categoryId) => {
    setOpenCategory(openCategory === categoryId ? null : categoryId);
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="hidden border-b border-orange-100 bg-orange-50 text-gray-700 lg:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-[11px] sm:px-6 lg:px-8">
          <p className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-orange-600" /> Equipment support and coordinated delivery across Kenya
          </p>
          <a href={SALES_TEL_HREF} className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-orange-700">
            <FaPhoneAlt className="h-2.5 w-2.5 text-orange-600" /> Call {SALES_PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid h-20 grid-cols-[auto_1fr_auto] items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src={sevcoLogo} alt="Sevco Machinery" className="h-12 w-auto" />
            </Link>
          </div>

          {/* Centered desktop navigation */}
            <div className="hidden md:flex col-start-2 justify-self-center items-center gap-1">
              <Link
                to="/products"
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  pathname.startsWith('/products')
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-950'
                }`}
              >
                Shop Equipment
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setIsEquipmentMenuOpen(true)}
                onMouseLeave={() => setIsEquipmentMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsEquipmentMenuOpen((open) => !open)}
                  aria-expanded={isEquipmentMenuOpen}
                  aria-controls="desktop-equipment-menu"
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    pathname.startsWith('/category/') || isEquipmentMenuOpen
                      ? 'bg-orange-50 text-orange-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-950'
                  }`}
                >
                  Categories
                  <FaChevronDown className={`h-2.5 w-2.5 transition-transform ${isEquipmentMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isEquipmentMenuOpen && (
                  <div
                    id="desktop-equipment-menu"
                    className="fixed left-1/2 top-[58px] w-[calc(100vw-2rem)] max-w-[860px] -translate-x-1/2 pt-[34px] lg:top-[90px]"
                  >
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-950/10">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">Equipment catalogue</p>
                          <p className="mt-1 text-sm text-gray-500">Browse by the work you need to complete.</p>
                        </div>
                        <Link to="/products" onClick={() => setIsEquipmentMenuOpen(false)} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-orange-600">
                          {equipmentCount === null ? 'View all equipment' : `View all ${equipmentCount} products`} <FaArrowRight className="text-xs" />
                        </Link>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {categories.slice(0, 8).map((category) => {
                          const CategoryIcon = getCategoryIcon(category.name);
                          return (
                          <div key={category.id} className="rounded-xl border border-transparent p-3 hover:border-orange-100 hover:bg-orange-50/60">
                            <button onClick={() => handleCategoryClick(category)} className="flex w-full items-center gap-3 text-left text-sm font-bold text-gray-950 hover:text-orange-700">
                              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gray-950 text-white">
                                <CategoryIcon className="h-3.5 w-3.5" />
                              </span>
                              <span>{category.name}</span>
                              <FaArrowRight className="ml-auto h-2.5 w-2.5 text-gray-300" />
                            </button>
                            {category.subcategories?.length > 0 && (
                              <div className="ml-12 mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                                {category.subcategories.slice(0, 4).map((subcat) => (
                                  <button key={subcat.id} onClick={() => handleCategoryClick(subcat)} className="text-left text-xs leading-5 text-gray-500 hover:text-orange-600">
                                    {subcat.name}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )})}
                      </div>
                      {categories.length > 8 && (
                        <Link to="/products" onClick={() => setIsEquipmentMenuOpen(false)} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-orange-700 hover:text-orange-800">
                          Browse {categories.length - 8} more categories <FaArrowRight className="h-2.5 w-2.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <Link
                to="/about-us"
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  pathname === '/about-us'
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-950'
                }`}
              >
                Why Sevco
              </Link>
            </div>

          {/* Right side actions */}
          <div className="col-start-3 flex items-center gap-2 justify-self-end">
            <form ref={desktopSearchRef} onSubmit={handleSearchSubmit} className="relative hidden w-64 xl:block">
              <FaSearch className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchResults.length > 0 && setShowSearchResults(true)}
                placeholder="Search machines or models…"
                aria-label="Search equipment or model number"
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white"
              />
              {showSearchResults && searchQuery.trim() && (
                <div className="absolute right-0 top-full z-50 mt-2 max-h-80 w-80 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-2xl shadow-gray-950/10">
                  {searchResults.length > 0 ? (
                    searchResults.slice(0, 6).map((result) => (
                      <button
                        type="button"
                        key={result.id}
                        className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-gray-50"
                        onClick={() => handleSearchItemClick(result.id)}
                      >
                        <img src={result.image} alt="" className="h-11 w-11 rounded-lg bg-stone-100 object-contain p-1" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-gray-900">{result.name}</span>
                          <span className="block text-xs text-gray-500">
                            {Number(result.price) <= 0 ? 'Contact for price' : formatKes(result.price)}
                          </span>
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-center text-sm text-gray-500">No matching equipment found.</p>
                  )}
                  <button type="submit" className="mt-1 flex w-full items-center justify-between rounded-lg border-t border-gray-100 px-3 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-50">
                    Search the full catalogue <FaArrowRight className="h-2.5 w-2.5" />
                  </button>
                </div>
              )}
            </form>
            <a
              href={SALES_TEL_HREF}
              className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-700 transition-colors"
            >
              <FaPhoneAlt className="text-sm" /> Call Sales
            </a>
            <button
              ref={searchButtonRef}
              onClick={() => setIsSearchModalOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors xl:hidden"
              aria-label="Search"
            >
              <FaSearch className="h-4 w-4" />
            </button>
            <Link
              to="/cart"
              className={`relative inline-flex items-center gap-2 rounded-lg p-2 text-sm font-semibold transition-colors ${
                pathname === '/cart' || pathname === '/checkout' ? 'bg-orange-50 text-orange-700' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
              aria-label="View cart"
            >
              <FaShoppingCart className="h-4 w-4" />
              <span className="hidden lg:inline">Cart{cartItemCount > 0 ? ` · ${cartItemCount}` : ''}</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gray-900 text-[10px] font-medium text-white lg:hidden">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="fixed inset-0 z-50 bg-white overflow-y-auto" aria-label="Mobile navigation">
          <div className="p-4">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                <img src={sevcoLogo} alt="Sevco Machinery" className="h-12 w-auto" />
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 hover:text-gray-900" aria-label="Close menu">
                <FaTimes className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1">
              <Link
                to="/products"
                className="flex items-center justify-between w-full px-3 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop Equipment <FaArrowRight className="text-xs text-orange-600" />
              </Link>
              <p className="px-3 pt-5 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">Categories</p>
              {categories.length === 0 && (
                <p className="px-3 py-3 text-sm text-gray-500">Categories are temporarily unavailable. Browse all equipment instead.</p>
              )}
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
                Why Sevco
              </Link>
              <Link
                to="/orders"
                className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Track Order
              </Link>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <a
                href={SALES_TEL_HREF}
                className="mb-2 flex items-center gap-3 rounded-lg bg-gray-950 px-3 py-3 text-base font-semibold text-white"
              >
                <FaPhoneAlt className="h-4 w-4" /> Call Sales · {SALES_PHONE_DISPLAY}
              </a>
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
          <div role="dialog" aria-modal="true" aria-labelledby="search-dialog-title" className="fixed inset-x-0 top-0 z-50 bg-white shadow-lg">
            <div className="max-w-2xl mx-auto p-4">
              <h2 id="search-dialog-title" className="sr-only">Search equipment</h2>
              <form onSubmit={handleSearchSubmit} className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search drills, saws, pumps and equipment..."
                  autoFocus
                  aria-label="Search equipment"
                  className="w-full pl-10 pr-10 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button
                  type="button"
                  onClick={() => setIsSearchModalOpen(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Close search"
                >
                  <FaTimes className="h-4 w-4" />
                </button>
              </form>
              {showSearchResults && (
                <div className="mt-2 max-h-72 overflow-y-auto border-t border-gray-100">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <button
                        type="button"
                        key={result.id}
                        className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-gray-50 transition-colors"
                        onClick={() => handleSearchItemClick(result.id)}
                      >
                        <img src={result.image} alt={result.name} className="w-10 h-10 object-cover rounded" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{result.name}</p>
                          <p className="text-xs text-gray-500">
                            {Number(result.price) <= 0
                              ? 'Contact for price'
                              : formatKes(result.price)}
                          </p>
                        </div>
                      </button>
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

Navbar.displayName = 'Navbar';

export default Navbar;
