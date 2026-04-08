import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct } from '../features/products/productSlice';
import { FaEdit, FaTrash, FaSearch, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const ProductTable = ({ setCurrentProduct }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: products, status } = useSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
    }
  };

  const filteredProducts = products.filter(product => 
    product.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Product List</h2>
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            className="w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute left-3 top-3 text-gray-400">
            <FaSearch />
          </div>
        </div>
      </div>

      {status === 'loading' && <p className="text-center text-gray-500 py-4">Loading products...</p>}
      
      {status === 'succeeded' && filteredProducts.length === 0 && (
        <div className="text-center py-10 bg-gray-50 rounded border border-dashed border-gray-300">
          <p className="text-gray-500 font-medium">No records found</p>
        </div>
      )}

      {status === 'succeeded' && filteredProducts.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Photo
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Price / Offer
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Qty
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Added Date
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id}>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm">
                    {product.photo ? (
                      <div className="flex-shrink-0 w-12 h-12">
                        <img className="w-full h-full rounded object-cover" src={product.photo} alt="product" />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 font-medium whitespace-no-wrap">{product.productName}</p>
                    <p className="text-gray-500 text-xs truncate w-40">{product.description}</p>
                  </td>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">₹{product.price}</p>
                    {product.offerPrice && <p className="text-green-600 text-xs whitespace-no-wrap">Offer: ₹{product.offerPrice}</p>}
                  </td>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{product.qty}</p>
                  </td>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{new Date(product.addedDate).toLocaleDateString()}</p>
                  </td>
                  <td className="px-5 py-3 border-b border-gray-200 bg-white text-sm text-center">
                    <button 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="text-green-500 hover:text-green-700 mr-4 focus:outline-none"
                      title="View Details"
                    >
                      <FaEye size={18} />
                    </button>
                    <button 
                      onClick={() => setCurrentProduct(product)}
                      className="text-blue-500 hover:text-blue-700 mr-4 focus:outline-none"
                      title="Edit"
                    >
                      <FaEdit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500 hover:text-red-700 focus:outline-none"
                      title="Delete"
                    >
                      <FaTrash size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
