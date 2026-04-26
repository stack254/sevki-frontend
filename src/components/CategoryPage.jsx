import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { FaChevronRight, FaSpinner } from 'react-icons/fa';
import api from '../utils/api';
import ProductList from './ProductList';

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
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-4xl text-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 my-4" role="alert">
        <p className="font-bold">Error</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-gray-800">Category not found</h2>
        <Link to="/" className="text-blue-500 hover:underline mt-4 inline-block">
          Return to Home
        </Link>
      </div>
    );
  }

  const isParentCategory = !category.parent;
  const categoryIds = isParentCategory 
    ? [category.id, ...(category.subcategories || []).map(sub => sub.id)]
    : [category.id];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{category.name}</h1>
        <p className="text-gray-600 mb-6">{category.description}</p>
        
        {isParentCategory && category.subcategories && category.subcategories.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Subcategories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {category.subcategories.map(subcat => (
                <Link 
                  key={subcat.id} 
                  to={`/category/${subcat.id}`}
                  className="flex items-center p-3 bg-gray-100 rounded-md hover:bg-gray-200 transition duration-300"
                >
                  <span className="flex-grow">{subcat.name}</span>
                  <FaChevronRight className="text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <nav className="text-sm breadcrumbs mb-6">
          <ul className="flex flex-wrap items-center text-gray-500">
            <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
            <li className="mx-2">/</li>
            {category.parent && (
              <>
                <li><Link to={`/category/${category.parent.id}`} className="hover:text-blue-500">{category.parent.name}</Link></li>
                <li className="mx-2">/</li>
              </>
            )}
            <li className="text-gray-700 font-semibold">{category.name}</li>
          </ul>
        </nav>
      </div>

      <ProductList categoryIds={categoryIds} isParentCategory={isParentCategory} />
    </div>
  );
};

export default CategoryPage;