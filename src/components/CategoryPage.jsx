import { useState, useEffect, useCallback } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { FaArrowRight, FaSpinner } from 'react-icons/fa';
import api from '../utils/api';
import ProductList from './ProductList';
import Seo from './Seo';

const CategoryPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategory = useCallback(async () => {
    if (!id) {
      setError('Category ID is missing. Current path: ' + location.pathname);
      setLoading(false);
      return;
    }
  
    try {
      setLoading(true);
      const response = await api.get(`/categories/${id}/`);
      setCategory(response.data);
    } catch (err) {
      console.error('Error fetching category:', err);
      setError(`Failed to fetch category. ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  }, [id, location.pathname]);

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] bg-stone-50">
        <FaSpinner className="animate-spin text-3xl text-orange-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center" role="alert">
        <p className="text-sm font-bold uppercase tracking-widest text-red-600">Unable to load category</p>
        <p className="mt-3 text-gray-600">{error}</p>
        <Link to="/products" className="mt-6 inline-flex rounded-lg bg-gray-950 px-5 py-3 text-sm font-semibold text-white">Browse all equipment</Link>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-gray-800">Category not found</h2>
        <Link to="/products" className="text-orange-600 hover:underline mt-4 inline-block">
          Browse all equipment
        </Link>
      </div>
    );
  }

  const isParentCategory = !category.parent;
  const categoryIds = isParentCategory 
    ? [category.id, ...(category.subcategories || []).map(sub => sub.id)]
    : [category.id];

  return (
    <div className="bg-white min-h-screen">
      <Seo
        title={`${category.name} Equipment`}
        description={category.description || `Browse ${category.name} from Sevco Machinery and enquire through WhatsApp.`}
        path={`/category/${category.id}/${encodeURIComponent(category.name)}`}
      />
      <header className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-gray-400 mb-6">
            <Link to="/" className="hover:text-orange-400">Home</Link>
            <span className="mx-2">/</span>
            {category.parent && (
              <><Link to={`/category/${category.parent.id}`} className="hover:text-orange-400">{category.parent.name}</Link><span className="mx-2">/</span></>
            )}
            <span className="text-white">{category.name}</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">Equipment category</p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">{category.name}</h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-8 text-gray-300">{category.description}</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {isParentCategory && category.subcategories && category.subcategories.length > 0 && (
          <section className="mb-12">
            <div className="flex items-end justify-between mb-5">
              <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">Narrow your search</p><h2 className="mt-1 text-2xl font-bold text-gray-950">Shop by equipment type</h2></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {category.subcategories.map(subcat => (
                <Link 
                  key={subcat.id} 
                  to={`/category/${subcat.id}/${encodeURIComponent(subcat.name)}`}
                  className="group flex items-center justify-between rounded-xl border border-gray-200 bg-stone-50 p-5 hover:border-orange-400 hover:bg-white transition-colors"
                >
                  <span className="font-semibold text-gray-900">{subcat.name}</span>
                  <FaArrowRight className="text-xs text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </section>
        )}
        <ProductList categoryIds={categoryIds} embedded enableSeo={false} />
      </div>
    </div>
  );
};

export default CategoryPage;
