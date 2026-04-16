import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, CONDITIONS } from '../utils/constants';

const ProductCard = ({ product }) => {
  const getCategoryIcon = (category) => {
    const cat = CATEGORIES.find(c => c.value === category);
    return cat ? cat.icon : '📦';
  };

  const getConditionColor = (condition) => {
    const cond = CONDITIONS.find(c => c.value === condition);
    return cond ? cond.color : 'bg-gray-100 text-gray-800';
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover:transform hover:-translate-y-1 border border-gray-200"
    >
      {/* Product Image */}
      <div className="aspect-w-16 aspect-h-12 bg-gray-100">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <div className="text-center">
              <span className="text-4xl">{getCategoryIcon(product.category)}</span>
              <p className="text-gray-500 text-sm mt-2">No Image</p>
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 flex-1 mr-2">
            {product.title}
          </h3>
          <p className="text-2xl font-bold text-primary-600 whitespace-nowrap">
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Category and Condition */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConditionColor(product.condition)}`}>
            {getCategoryIcon(product.category)} {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Location and Views */}
        <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-3">
          <div className="flex items-center space-x-1">
            <span>📍</span>
            <span>{product.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>👁️</span>
            <span>{product.views} views</span>
          </div>
        </div>

        {/* Seller Info */}
        {product.seller && (
          <div className="mt-2 pt-2 border-t text-xs text-gray-500">
            Sold by: <span className="font-medium">{product.seller.name}</span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;