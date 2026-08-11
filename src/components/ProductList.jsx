import { useState, useEffect, useCallback, memo } from "react";
import { FaShoppingCart, FaChevronLeft, FaChevronRight, FaSearch, FaTimes, FaSlidersH, FaWhatsapp } from "react-icons/fa";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import api from "../utils/api";
import { useCart } from "../context/CartContext";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import Seo from "./Seo";
import { formatKes } from "../utils/format";
import { getWhatsAppUrl } from "../config/contact";

const ProductCard = memo(({ product, onAddToCart, loading, index = 0 }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-lg overflow-hidden animate-pulse">
        <div className="aspect-[4/5] bg-gray-200" />
        <div className="p-4 space-y-3">
          <div className="h-3 bg-gray-200 rounded w-1/3" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    );
  }

  const contactForPrice = Number(product.price) <= 0;
  const whatsappUrl = getWhatsAppUrl(
    `Hello Sevco Machinery, I would like the price and availability for ${product.name} (ID: ${product.id}).`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      {/* Clickable image area */}
      <Link
        to={`/products/${product.id}`}
        className="relative block aspect-[4/5] bg-stone-100 rounded-xl overflow-hidden mb-3"
        aria-label={`View ${product.name}`}
      >
        <LazyLoadImage
          src={product.image}
          alt={product.name}
          effect="blur"
          threshold={100}
          wrapperClassName="absolute inset-0"
          style={{ objectFit: "contain", width: "100%", height: "100%", padding: "0.75rem" }}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        {/* Badge */}
        {product.is_new && (
          <span className="absolute top-3 left-3 bg-gray-900 text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-md">
            New
          </span>
        )}
      </Link>

      {/* Product info */}
      <div className="space-y-1.5">
        {(product.category?.name || product.category_name) && (
          <p className="text-[11px] text-gray-400 uppercase tracking-widest font-medium">
            {product.category?.name || product.category_name}
          </p>
        )}
        <h3 className="text-sm font-medium leading-5 text-gray-900">
          <Link to={`/products/${product.id}`} className="line-clamp-2 min-h-10 hover:text-orange-600 transition-colors" title={product.name}>
            {product.name}
          </Link>
        </h3>
        <p className={`text-sm font-semibold ${contactForPrice ? "text-orange-600" : "text-gray-900"}`}>
          {contactForPrice ? "Contact for price" : formatKes(product.price)}
        </p>
      </div>

      {contactForPrice ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full bg-[#25D366] text-white py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#22c55e] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <FaWhatsapp className="h-3.5 w-3.5" />
          Ask on WhatsApp
        </a>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="mt-3 w-full bg-gray-900 text-white py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide hover:bg-orange-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <FaShoppingCart className="h-3 w-3" />
          Add to Cart
        </button>
      )}
    </motion.div>
  );
});

ProductCard.displayName = "ProductCard";

const ProductList = ({ categoryIds, embedded = false, enableSeo = true }) => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState("-created_at");
  const [selectedCategory, setSelectedCategory] = useState(
    categoryIds?.length ? categoryIds.join(",") : ""
  );
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [showFilters, setShowFilters] = useState(false);
  const productsPerPage = 12;

  const { addToCart } = useCart();

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let url = `/products/?page=${currentPage}&limit=${productsPerPage}&ordering=${sortBy}`;

      if (searchTerm) {
        url += `&search=${encodeURIComponent(searchTerm)}`;
      }

      if (selectedCategory) {
        url += `&category=${selectedCategory}`;
      }

      const response = await api.get(url);
      setProducts(response.data.results || []);
      const count = response.data.count || 0;
      setTotalCount(count);
      setTotalPages(Math.ceil(count / productsPerPage));
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [currentPage, sortBy, selectedCategory, searchTerm]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const query = searchParams.get("search") || "";
    setSearchTerm(query);
    setSearchInput(query);
    setCurrentPage(1);
  }, [searchParams]);

  useEffect(() => {
    if (categoryIds?.length) {
      setSelectedCategory(categoryIds.join(","));
      setCurrentPage(1);
    }
  }, [categoryIds]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories/");
        const categoriesData = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSort = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (catId) => {
    const normalizedId = String(catId);
    setSelectedCategory(normalizedId === selectedCategory ? "" : normalizedId);
    setCurrentPage(1);
  };

  const handleAddToCart = async (product) => {
    try {
      const result = await addToCart(product.id, 1);
      if (result && result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
      toast.error("Failed to add product to cart. Please try again.");
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput);
    setCurrentPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearchTerm("");
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearchInput("");
    setSearchTerm("");
    setSelectedCategory("");
    setSortBy("-created_at");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm || selectedCategory || sortBy !== "-created_at";

  const sortOptions = [
    { value: "-created_at", label: "Newest" },
    { value: "price", label: "Price: Low to High" },
    { value: "-price", label: "Price: High to Low" },
    { value: "name", label: "A - Z" },
    { value: "-name", label: "Z - A" },
  ];

  return (
    <div className={`bg-white ${embedded ? "" : "min-h-screen"}`}>
      {enableSeo && <Seo
        title={searchTerm ? `${searchTerm} Equipment` : "Industrial Machinery Catalogue"}
        description="Browse Sevco Machinery power tools, pumps, compressors, food-processing, agricultural and workshop equipment with clear prices and WhatsApp support."
        path="/products"
      />}
      {/* Page Header */}
      {!embedded && (
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Industrial Equipment
          </h1>
          <p className="mt-2 text-gray-500 text-sm sm:text-base">
            Shop power tools, water pumps and workshop machinery for professional and everyday use.
          </p>
        </div>
      </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <div className="py-4 sm:py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-3.5 w-3.5" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search drills, saws, grinders, pumps..."
              aria-label="Search equipment catalogue"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent placeholder:text-gray-400"
            />
            {searchInput && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <FaTimes className="h-3 w-3" />
              </button>
            )}
          </form>

          <div className="flex items-center gap-3">
            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
              aria-controls="mobile-product-filters"
              className={`sm:hidden flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
                showFilters
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
              }`}
            >
              <FaSlidersH className="h-3 w-3" />
              Filters
            </button>

            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700 cursor-pointer hover:border-gray-300 transition-colors"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Results count */}
            <span className="hidden sm:inline text-sm text-gray-400" aria-live="polite">
              {loading ? "Loading products…" : `${totalCount} ${totalCount === 1 ? "product" : "products"}`}
            </span>
          </div>
        </div>

        <div className="flex gap-8 py-6 sm:py-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden sm:block w-56 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-4">
                  Categories
                </h3>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryChange("")}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                      !selectedCategory
                        ? "bg-gray-900 text-white font-medium"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                        selectedCategory === String(category.id)
                          ? "bg-gray-900 text-white font-medium"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-gray-500 underline underline-offset-4 hover:text-gray-900 transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Mobile Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                id="mobile-product-filters"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="sm:hidden fixed inset-x-0 top-16 z-40 bg-white border-b border-gray-200 shadow-lg overflow-hidden"
              >
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest">
                      Categories
                    </h3>
                    <button
                      onClick={() => setShowFilters(false)}
                      className="text-gray-400 hover:text-gray-600"
                      aria-label="Close filters"
                    >
                      <FaTimes className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        handleCategoryChange("");
                        setShowFilters(false);
                      }}
                      className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                        !selectedCategory
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      All
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          handleCategoryChange(category.id);
                          setShowFilters(false);
                        }}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          selectedCategory === String(category.id)
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                  {hasActiveFilters && (
                    <button
                      onClick={() => {
                        clearAllFilters();
                        setShowFilters(false);
                      }}
                      className="text-sm text-gray-500 underline underline-offset-4"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {searchTerm && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                    "{searchTerm}"
                    <button onClick={clearSearch} className="text-gray-400 hover:text-gray-600">
                      <FaTimes className="h-2.5 w-2.5" />
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                    {selectedCategory.includes(",")
                      ? "All category equipment"
                      : categories.find((c) => String(c.id) === selectedCategory)?.name || "Category"}
                    <button
                      onClick={() => handleCategoryChange("")}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <FaTimes className="h-2.5 w-2.5" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {error ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 px-6 py-20 text-center" role="alert">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-red-500">
                  <FaTimes className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">We could not load the catalogue</h3>
                <p className="mt-2 max-w-md text-sm text-gray-600">Check your connection and try again. You can also contact us on WhatsApp for immediate product help.</p>
                <button onClick={fetchProducts} className="mt-6 rounded-lg bg-gray-950 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600">
                  Try again
                </button>
              </div>
            ) : loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {[...Array(productsPerPage)].map((_, index) => (
                  <ProductCard key={index} loading={true} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <FaSearch className="h-6 w-6 text-gray-300" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">No products found</h3>
                <p className="text-sm text-gray-500 mb-6">
                  Try adjusting your search or filter criteria.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="text-sm font-medium text-gray-900 underline underline-offset-4 hover:text-gray-600"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-x-6 sm:gap-y-10">
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 mb-4 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Previous page"
                    >
                      <FaChevronLeft className="h-3 w-3" />
                    </button>

                    {/* Page numbers */}
                    {(() => {
                      const pages = [];
                      const maxVisible = 5;
                      let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
                      let end = Math.min(totalPages, start + maxVisible - 1);
                      if (end - start + 1 < maxVisible) {
                        start = Math.max(1, end - maxVisible + 1);
                      }

                      if (start > 1) {
                        pages.push(
                          <button key={1} onClick={() => handlePageChange(1)} className="w-10 h-10 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
                            1
                          </button>
                        );
                        if (start > 2) {
                          pages.push(<span key="start-ellipsis" className="px-1 text-gray-400">...</span>);
                        }
                      }

                      for (let i = start; i <= end; i++) {
                        pages.push(
                          <button
                            key={i}
                            onClick={() => handlePageChange(i)}
                            className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                              currentPage === i
                                ? "bg-gray-900 text-white"
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {i}
                          </button>
                        );
                      }

                      if (end < totalPages) {
                        if (end < totalPages - 1) {
                          pages.push(<span key="end-ellipsis" className="px-1 text-gray-400">...</span>);
                        }
                        pages.push(
                          <button key={totalPages} onClick={() => handlePageChange(totalPages)} className="w-10 h-10 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
                            {totalPages}
                          </button>
                        );
                      }

                      return pages;
                    })()}

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Next page"
                    >
                      <FaChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
