export const CATEGORIES = [
  { value: 'electronics', label: 'Electronics', icon: '📱', color: 'bg-blue-100 text-blue-800' },
  { value: 'furniture', label: 'Furniture', icon: '🛋️', color: 'bg-green-100 text-green-800' },
  { value: 'clothing', label: 'Clothing', icon: '👕', color: 'bg-purple-100 text-purple-800' },
  { value: 'books', label: 'Books', icon: '📚', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'vehicles', label: 'Vehicles', icon: '🚗', color: 'bg-red-100 text-red-800' },
  { value: 'other', label: 'Other', icon: '📦', color: 'bg-gray-100 text-gray-800' },
];

export const CONDITIONS = [
  { value: 'excellent', label: 'Excellent', color: 'bg-green-100 text-green-800' },
  { value: 'good', label: 'Good', color: 'bg-blue-100 text-blue-800' },
  { value: 'fair', label: 'Fair', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'poor', label: 'Poor', color: 'bg-red-100 text-red-800' },
];

export const PRODUCT_STATUS = [
  { value: 'available', label: 'Available', color: 'bg-green-100 text-green-800' },
  { value: 'sold', label: 'Sold', color: 'bg-gray-100 text-gray-800' },
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
];

export const API_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};