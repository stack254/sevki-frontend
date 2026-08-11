import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../utils/api";
import {
  FaShoppingCart,
  FaStar,
  FaWhatsapp,
  FaTruck,
  FaExchangeAlt,
  FaShieldAlt,
  FaChevronLeft,
  FaChevronRight,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import Seo from "./Seo";
import { formatKes } from "../utils/format";
import DOMPurify from "dompurify";
import { getWhatsAppUrl } from "../config/contact";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${id}/`);
        setProduct(response.data);
        setSelectedImage(0);
        setQuantity(1);

        // Fetch related products
        const categoryId = response.data.category?.id || response.data.category;
        if (categoryId) {
          try {
            const relatedRes = await api.get(
              `/products/?category=${categoryId}&limit=4`
            );
            const related = (relatedRes.data.results || []).filter(
              (p) => p.id !== response.data.id
            );
            setRelatedProducts(related.slice(0, 4));
          } catch {
            setRelatedProducts([]);
          }
        }
      } catch (err) {
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      const result = await addToCart(product.id, quantity);
      if (result && result.success) {
        toast.success(result.message);
      } else {
        toast.error(result?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
      toast.error("Failed to add product to cart. Please try again.");
    } finally {
      setIsAddingToCart(false);
    }
  };

  const images = product?.images?.length > 0
    ? product.images
    : product?.image
    ? [product.image]
    : [];
  const contactForPrice = Number(product?.price || 0) <= 0;

  const nextImage = () => {
    if (images.length > 1) {
      setSelectedImage((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (images.length > 1) {
      setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  if (loading) {
    return (
      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb skeleton */}
          <div className="h-4 bg-gray-100 rounded w-48 mb-8" />
          <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
            {/* Image skeleton */}
            <div className="aspect-[3/4] bg-gray-100 rounded-lg animate-pulse" />
            {/* Details skeleton */}
            <div className="mt-8 lg:mt-0 space-y-6">
              <div className="h-3 bg-gray-100 rounded w-24" />
              <div className="h-8 bg-gray-100 rounded w-3/4" />
              <div className="h-6 bg-gray-100 rounded w-32" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-100 rounded w-full" />
                <div className="h-4 bg-gray-100 rounded w-5/6" />
                <div className="h-4 bg-gray-100 rounded w-4/6" />
              </div>
              <div className="h-14 bg-gray-100 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <p className="text-gray-500 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 underline underline-offset-4 hover:text-gray-600"
          >
            <FaArrowLeft className="text-xs" />
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const plainDescription = product.description
    ? product.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    : `${product.name} from Sevco Machinery.`;
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: images[0],
    description: plainDescription,
    sku: String(product.id),
    ...(contactForPrice
      ? {}
      : {
          offers: {
            "@type": "Offer",
            priceCurrency: "KES",
            price: Number(product.price).toFixed(2),
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: "Sevco Machinery" },
            url: new URL(`/products/${product.id}`, window.location.origin).toString(),
          },
        }),
  };

  return (
    <div className="bg-white min-h-screen">
      <Seo
        title={product.name}
        description={plainDescription.slice(0, 160)}
        path={`/products/${product.id}`}
        image={images[0]}
        type="product"
        structuredData={productSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="py-4 sm:py-6">
          <ol className="flex items-center gap-2 text-sm text-gray-400">
            <li>
              <Link to="/" className="hover:text-gray-900 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link to="/products" className="hover:text-gray-900 transition-colors">
                Shop
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium truncate max-w-[200px]">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Product Section */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16 pb-16">
          {/* Image Gallery */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[4/5] bg-stone-50 rounded-lg overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <LazyLoadImage
                    src={images[selectedImage]}
                    alt={`${product.name} - View ${selectedImage + 1}`}
                    effect="blur"
                    wrapperClassName="w-full h-full"
                    style={{ objectFit: "contain", width: "100%", height: "100%", padding: "1rem" }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors shadow-sm"
                    aria-label="Previous image"
                  >
                    <FaChevronLeft className="h-3 w-3" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors shadow-sm"
                    aria-label="Next image"
                  >
                    <FaChevronRight className="h-3 w-3" />
                  </button>
                </>
              )}

              {/* Image counter */}
              {images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-gray-700">
                  {selectedImage + 1} / {images.length}
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
                      selectedImage === index
                        ? "ring-2 ring-gray-900 ring-offset-2"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Category */}
              {(product.category?.name || product.category_name) && (
                <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-medium mb-3">
                  {product.category?.name || product.category_name}
                </p>
              )}

              {/* Name */}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((rating) => (
                      <FaStar
                        key={rating}
                        className={`h-3.5 w-3.5 ${
                          product.rating > rating
                            ? "text-yellow-400"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">
                    ({product.reviews || 0} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="mt-5 pb-6 border-b border-gray-100">
                <p className={`text-2xl sm:text-3xl font-bold ${contactForPrice ? "text-orange-600" : "text-gray-900"}`}>
                  {contactForPrice
                    ? "Contact for price"
                    : formatKes(product.price)}
                </p>
              </div>

              {/* Description */}
              {product.description && (
                <div className="mt-6 pb-6 border-b border-gray-100">
                  <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-3">
                    Description
                  </h3>
                  <div
                    className="text-sm text-gray-600 leading-relaxed prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(product.description) }}
                  />
                </div>
              )}

              {/* Quantity Selector */}
              {!contactForPrice && (
              <div className="mt-6 pb-6 border-b border-gray-100">
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-3">
                  Quantity
                </h3>
                <div className="inline-flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-l-lg transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <FaMinus className="h-2.5 w-2.5" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    className="w-14 h-11 text-center text-sm font-medium text-gray-900 border-x border-gray-200 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-r-lg transition-colors"
                    aria-label="Increase quantity"
                  >
                    <FaPlus className="h-2.5 w-2.5" />
                  </button>
                </div>
              </div>
              )}

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {!contactForPrice && (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className={`w-full bg-gray-900 text-white rounded-lg py-4 px-6 text-sm font-semibold tracking-wide hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all flex items-center justify-center gap-2 ${
                    isAddingToCart ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                >
                  {isAddingToCart ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <FaShoppingCart className="text-xs" />
                  )}
                  {isAddingToCart ? "Adding to Cart..." : "Add to Cart"}
                </button>
                )}

                <a
                  href={getWhatsAppUrl(
                    contactForPrice
                      ? `Hello Sevco Machinery, I would like the price and availability for ${product.name} (ID: ${product.id}).`
                      : `I'm interested in ordering ${product.name} (ID: ${product.id}). Price: ${formatKes(product.price)}. Quantity: ${quantity}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white rounded-lg py-4 px-6 text-sm font-semibold tracking-wide hover:bg-[#22c55e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="text-base" />
                  {contactForPrice ? "Ask Price on WhatsApp" : "Order via WhatsApp"}
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { icon: FaTruck, label: "Delivery", sub: "Arranged on confirmation" },
                  { icon: FaExchangeAlt, label: "Support", sub: "Product guidance" },
                  { icon: FaShieldAlt, label: "Assisted Ordering", sub: "No online card payment" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="text-center p-3 rounded-lg bg-gray-50"
                  >
                    <Icon className="h-4 w-4 text-gray-400 mx-auto mb-1.5" />
                    <p className="text-xs font-semibold text-gray-900">{label}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-gray-100 py-12 sm:py-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                You May Also Like
              </h2>
              <Link
                to="/products"
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/products/${item.id}`)}
                >
                  <div className="relative aspect-[4/5] bg-stone-100 rounded-lg overflow-hidden mb-3">
                    <LazyLoadImage
                      src={item.image}
                      alt={item.name}
                      effect="blur"
                      wrapperClassName="absolute inset-0"
                      style={{
                        objectFit: "contain",
                        padding: "0.75rem",
                        width: "100%",
                        height: "100%",
                      }}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-gray-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className={`text-sm font-semibold mt-1 ${Number(item.price) <= 0 ? "text-orange-600" : "text-gray-900"}`}>
                    {Number(item.price) <= 0
                      ? "Contact for price"
                      : formatKes(item.price)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
