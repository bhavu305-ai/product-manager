import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct, updateProduct } from '../features/products/productSlice';

const ProductForm = ({ currentProduct, setCurrentProduct }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    productName: '',
    price: '',
    offerPrice: '',
    photo: '', // base64 string
    qty: '',
    description: '',
    addedDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD format initially
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (currentProduct) {
      setFormData(currentProduct);
    } else {
      setFormData({
        productName: '',
        price: '',
        offerPrice: '',
        photo: '',
        qty: '',
        description: '',
        addedDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [currentProduct]);

  const validate = () => {
    let newErrors = {};
    if (!formData.productName) newErrors.productName = "Product Name is required";
    if (!formData.price || formData.price <= 0) newErrors.price = "Valid Price is required";
    if (!formData.offerPrice || formData.offerPrice <= 0) newErrors.offerPrice = "Valid Offer Price is required";
    if (!formData.qty || formData.qty <= 0) newErrors.qty = "Valid Quantity is required";
    if (!formData.description) newErrors.description = "Description is required";
    if (!formData.addedDate) newErrors.addedDate = "Date is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (currentProduct) {
        dispatch(updateProduct({ id: currentProduct.id, productData: formData }));
        setCurrentProduct(null);
      } else {
        dispatch(addProduct(formData));
      }
      setFormData({
        productName: '',
        price: '',
        offerPrice: '',
        photo: '',
        qty: '',
        description: '',
        addedDate: new Date().toISOString().split('T')[0],
      });
      document.getElementById('photoInput').value = ''; // Reset file input
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {currentProduct ? 'Edit Product' : 'Add New Product'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <input 
              type="text" 
              className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.productName ? 'border-red-500' : ''}`}
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
              placeholder="Enter product name"
            />
            {errors.productName && <p className="text-red-500 text-xs mt-1">{errors.productName}</p>}
          </div>

          {/* Added Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Added Date</label>
            <input 
              type="date" 
              className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.addedDate ? 'border-red-500' : ''}`}
              value={formData.addedDate}
              onChange={(e) => setFormData({...formData, addedDate: e.target.value})}
            />
            {errors.addedDate && <p className="text-red-500 text-xs mt-1">{errors.addedDate}</p>}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
            <input 
              type="number" 
              className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.price ? 'border-red-500' : ''}`}
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              placeholder="e.g. 1000"
            />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
          </div>

          {/* Offer Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Offer Price (₹)</label>
            <input 
              type="number" 
              className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.offerPrice ? 'border-red-500' : ''}`}
              value={formData.offerPrice}
              onChange={(e) => setFormData({...formData, offerPrice: e.target.value})}
              placeholder="e.g. 800"
            />
            {errors.offerPrice && <p className="text-red-500 text-xs mt-1">{errors.offerPrice}</p>}
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Quantity</label>
            <input 
              type="number" 
              className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.qty ? 'border-red-500' : ''}`}
              value={formData.qty}
              onChange={(e) => setFormData({...formData, qty: e.target.value})}
              placeholder="e.g. 50"
            />
            {errors.qty && <p className="text-red-500 text-xs mt-1">{errors.qty}</p>}
          </div>

          {/* Photo */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Photo</label>
            <input 
              id="photoInput"
              type="file" 
              accept="image/*"
              className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              onChange={handleImageChange}
            />
            {formData.photo && (
              <img src={formData.photo} alt="Preview" className="mt-2 h-16 w-16 object-cover rounded" />
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea 
            rows="3"
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border ${errors.description ? 'border-red-500' : ''}`}
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Product details..."
          ></textarea>
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>

        <div className="flex justify-end pt-4">
          {currentProduct && (
            <button 
              type="button"
              onClick={() => {
                setCurrentProduct(null);
                setErrors({});
              }}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
            >
              Cancel
            </button>
          )}
          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow"
          >
            {currentProduct ? 'Update Product' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
