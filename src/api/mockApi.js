const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getProducts = () => {
  const data = localStorage.getItem('products');
  return data ? JSON.parse(data) : [];
};

const saveProducts = (products) => {
  localStorage.setItem('products', JSON.stringify(products));
};

// GET
export const fetchProductsAPI = async () => {
  await delay(500); // Simulate network delay
  return getProducts();
};

// POST
export const addProductAPI = async (productData) => {
  await delay(500);
  const products = getProducts();
  const newProduct = {
    ...productData,
    id: Date.now().toString(), // basic unique id
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
};

// PUT
export const updateProductAPI = async (id, productData) => {
  await delay(500);
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...productData };
    saveProducts(products);
    return products[index];
  }
  throw new Error("Product not found");
};

// DELETE
export const deleteProductAPI = async (id) => {
  await delay(500);
  const products = getProducts();
  const filteredProducts = products.filter((p) => p.id !== id);
  saveProducts(filteredProducts);
  return id;
};
