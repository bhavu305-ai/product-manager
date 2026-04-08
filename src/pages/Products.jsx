import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

const Products = () => {
  const dispatch = useDispatch();
  const [currentProduct, setCurrentProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="mb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">Products Management</h1>
        <p className="text-gray-500 text-sm mt-1">Add, edit, or view your entire product inventory.</p>
      </div>
      
      <div className="space-y-8">
        <ProductForm 
          currentProduct={currentProduct} 
          setCurrentProduct={setCurrentProduct} 
        />
        <ProductTable 
          setCurrentProduct={setCurrentProduct} 
        />
      </div>
    </div>
  );
};

export default Products;
