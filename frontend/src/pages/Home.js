import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import SearchBar from '../components/SearchBar';
import { CATEGORIES } from '../utils/constants';

const Home = () => {
  const { user } = useAuth();

  const stats = [
    { number: '10,000+', label: 'Active Users' },
    { number: '50,000+', label: 'Products Listed' },
    { number: '95%', label: 'Satisfaction Rate' },
    { number: '200+', label: 'Cities Covered' },
  ];

  const features = [
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Verified users and secure transactions for peace of mind.'
    },
    {
      icon: '🚀',
      title: 'Easy to Use',
      description: 'Simple listing process and intuitive search functionality.'
    },
    {
      icon: '💰',
      title: 'Save Money',
      description: 'Find great deals on quality used items in your community.'
    },
    {
      icon: '🌍',
      title: 'Local Community',
      description: 'Connect with buyers and sellers in your local area.'
    },
    {
      icon: '⚡',
      title: 'Quick Sales',
      description: 'Sell your items faster with our optimized platform.'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Access our platform seamlessly on any device.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Buy and Sell Used Items<br />in Your Community
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover amazing deals on pre-loved items. Join thousands of buyers and sellers today in our trusted marketplace.
          </p>
          
          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products" 
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              🔍 Browse All Items
            </Link>
            {user ? (
              <Link 
                to="/add-product" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
              >
                ➕ Sell an Item
              </Link>
            ) : (
              <Link 
                to="/register" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
              >
                🚀 Get Started Free
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Popular Categories</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Explore items across various categories. Find exactly what you're looking for.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CATEGORIES.map((category, index) => (
              <Link
                key={index}
                to={`/products?category=${category.value}`}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 group border border-gray-200 hover:border-primary-300"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
                  {category.label}
                </h3>
                <p className="text-sm text-gray-500">Browse items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Why Choose Our Classifieds?</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We provide the best platform for buying and selling used items with complete peace of mind.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of happy users who are already buying and selling on our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Link 
                  to="/add-product" 
                  className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg shadow-lg"
                >
                  Start Selling Today
                </Link>
                <Link 
                  to="/products" 
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors text-lg"
                >
                  Browse Products
                </Link>
              </>
            ) : (
              <>
                <Link 
                  to="/register" 
                  className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg shadow-lg"
                >
                  Create Free Account
                </Link>
                <Link 
                  to="/products" 
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors text-lg"
                >
                  Browse as Guest
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;