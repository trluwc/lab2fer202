import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './components/Header';
import PromotionalBanner from './components/PromotionalBanner';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [addedProducts, setAddedProducts] = useState([]);

  const handleAddToCart = (product) => {
    setCartCount(cartCount + 1);
    setAddedProducts([...addedProducts, product.id]);
  };

  return (
    <div className="app">
      <Header cartCount={cartCount} />
      <PromotionalBanner />
      <ProductList onAddToCart={handleAddToCart} addedProducts={addedProducts} />
      <Footer />
    </div>
  );
}

export default App;
