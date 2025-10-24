import React, { useState } from 'react';
import { Header, ProductList, ProductDetails } from './components';
import { useCart } from './hooks';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('products'); // 'products' or 'product-detail'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  
  const {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice
  } = useCart();

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const handleAddToCart = (product, quantity = 1) => {
    addToCart(product, quantity);
    // You could show a toast notification here
    console.log(`Added ${quantity} x ${product.title} to cart`);
  };

  const handleBackToProducts = () => {
    setCurrentView('products');
    setSelectedProduct(null);
  };

  const handleCartClick = () => {
    // For now, just log cart contents
    // You could implement a cart modal or page here
    console.log('Cart Items:', cartItems);
    console.log('Total Price:', getTotalPrice());
  };

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onCartClick={handleCartClick}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      
      <main>
        {currentView === 'products' ? (
          <ProductList
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            limit={20}
          />
        ) : (
          <ProductDetails
            productId={selectedProduct?.id}
            onAddToCart={handleAddToCart}
            onBack={handleBackToProducts}
          />
        )}
      </main>
    </div>
  );
}

export default App;
