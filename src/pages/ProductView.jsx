import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import { FaArrowLeft, FaBox, FaTags, FaMoneyBillWave, FaCalendarAlt } from 'react-icons/fa';

const ProductView = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { items: products, status } = useSelector((state) => state.products);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (products.length > 0) {
      const foundProduct = products.find(p => p.id === id);
      if (foundProduct) {
        setProduct(foundProduct);
      }
    }
  }, [products, id]);

  if (status === 'loading') {
    return <div className="text-center py-20 text-gray-500 text-xl font-medium">Loading product details...</div>;
  }

  if (!product && status === 'succeeded') {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">Product Not Found</h2>
        <button onClick={() => navigate('/products')} className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
          Return to Products
        </button>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/products" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors">
          <FaArrowLeft className="mr-2" /> Back to Products
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-2/5 bg-gray-50 border-r border-gray-100 p-8 flex items-center justify-center">
            {product.photo ? (
              <img 
                src={product.photo} 
                alt={product.productName} 
                className="w-full max-w-sm rounded-xl shadow-md object-cover aspect-square"
              />
            ) : (
              <div className="w-full max-w-sm aspect-square bg-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 border border-gray-300">
                <FaBox size={64} className="mb-4 opacity-50" />
                <span className="font-medium">No Image Available</span>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="md:w-3/5 p-8 flex flex-col">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Product Details
              </span>
              <span className="text-sm text-gray-500 flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <FaCalendarAlt className="mr-2 text-gray-400" />
                Added: {new Date(product.addedDate).toLocaleDateString()}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.productName}
            </h1>
            
            <div className="flex-grow">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</h3>
              <p className="text-gray-700 mb-8 whitespace-pre-wrap leading-relaxed">
                {product.description || <span className="italic text-gray-400">No description provided for this product.</span>}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 rounded-xl border border-gray-100 mt-auto">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1 flex items-center">
                  <FaMoneyBillWave className="mr-2 text-gray-400" /> Regular Price
                </p>
                <p className={`text-2xl font-bold ${product.offerPrice ? 'text-gray-500 line-through opacity-70' : 'text-gray-900'}`}>
                  ₹{product.price}
                </p>
              </div>
              
              {product.offerPrice && (
                <div>
                  <p className="text-sm text-green-600 font-medium mb-1 flex items-center">
                    <FaTags className="mr-2 text-green-500" /> Offer Price
                  </p>
                  <p className="text-3xl font-extrabold text-green-600">
                    ₹{product.offerPrice}
                  </p>
                </div>
              )}

              <div className="col-span-2 border-t border-gray-200 mt-2 pt-4">
                <p className="text-sm text-gray-500 font-medium mb-1 flex items-center">
                  <FaBox className="mr-2 text-gray-400" /> Stock Quantity
                </p>
                <div className="flex items-center">
                   <p className="text-2xl font-bold text-gray-800 mr-2">
                     {product.qty}
                   </p>
                   <span className="text-sm font-medium text-gray-500 mt-1">units available</span>
                   {product.qty <= 5 && <span className="ml-3 text-xs font-bold bg-red-100 text-red-600 px-2 py-1 rounded">Low Stock</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
