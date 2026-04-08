import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaChartLine, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <div className="-mt-8 -mx-4 sm:-mx-6 lg:-mx-8">
      {/* Hero Section */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 py-24 text-center border-b border-gray-100">
        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block mb-2">Welcome to</span>
          <span className="block text-blue-600">Product Manager Pro</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          The ultimate solution for managing your product inventory. Keep track of your stock, prices, and product details with our easy-to-use interface.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/products"
            className="px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:text-lg transition-transform transform hover:-translate-y-1 shadow-xl hover:shadow-2xl flex items-center"
          >
            Manage Products <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </div>

      {/* Recent Products Slider Section */}
      {status === 'succeeded' && products.length > 0 && (
        <div className="bg-gray-50 py-16 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Recent Additions</h2>
              <p className="mt-2 text-gray-500">Check out the latest products added to your inventory.</p>
            </div>
            <Link to="/products" className="text-blue-600 hover:text-blue-800 font-medium hidden sm:block transition-colors">
              View All Inventory &rarr;
            </Link>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {[...products].reverse().slice(0, 10).map(product => (
                <div key={product.id} className="min-w-[280px] max-w-[280px] lg:min-w-[320px] lg:max-w-[320px] bg-white rounded-2xl shadow-sm border border-gray-200 flex-none snap-start overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col cursor-pointer">
                  <div className="h-56 bg-gray-100 relative overflow-hidden">
                    {product.photo ? (
                      <img src={product.photo} alt={product.productName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <FaBoxOpen size={48} className="opacity-20" />
                      </div>
                    )}
                    {product.offerPrice && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10 animate-pulse">
                        OFFER
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 truncate" title={product.productName}>
                      {product.productName}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">
                      {product.description || <span className="italic">No description available</span>}
                    </p>
                    <div className="mt-auto flex items-end justify-between border-t border-gray-100 pt-4">
                      <div>
                        {product.offerPrice ? (
                          <div className="flex flex-col">
                            <span className="text-xs text-gray-400 line-through mb-0.5">₹{product.price}</span>
                            <span className="text-xl font-extrabold text-green-600">₹{product.offerPrice}</span>
                          </div>
                        ) : (
                          <span className="text-xl font-extrabold text-gray-900">₹{product.price}</span>
                        )}
                      </div>
                      <Link 
                        to={`/product/${product.id}`}
                        className="px-4 py-2 bg-blue-50 text-blue-600 text-sm font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Features Section */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-blue-100 text-blue-600 mx-auto mb-6">
                <FaBoxOpen size={30} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Inventory Management</h3>
              <p className="text-gray-500 leading-relaxed">Easily add, edit, or remove products. Track quantities and never run out of stock.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-blue-100 text-blue-600 mx-auto mb-6">
                <FaChartLine size={30} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Price Tracking</h3>
              <p className="text-gray-500 leading-relaxed">Monitor regular prices and special offers to maximize your revenue seamlessly.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-blue-100 text-blue-600 mx-auto mb-6">
                <FaShieldAlt size={30} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Native</h3>
              <p className="text-gray-500 leading-relaxed">Your data is handled securely utilizing Redux Toolkit ensuring a snappy and consistent experience.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
