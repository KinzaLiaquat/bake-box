
import { useState, useEffect } from 'react';

import ShopHeader from './components/layout/ShopHeader';
import ProductSection from './components/products/ProductSection';
import ReviewSection from './components/reviews/ReviewSection';
import OrderInfo from './components/order/OrderInfo';
import CartSummary from './components/order/CartSummary';
import Footer from './components/layout/Footer';

import EventLab from './practice/EventLab';
import WaterTracker from './practice/WaterTracker';
import FAQ from './practice/FAQ';
import StarRating from './practice/StarRating';
import CakeBuilder from './practice/CakeBuilder';
import CartBadge from './practice/CartBadge';
import StudyPlanner from './practice/StudyPlanner';
import EffectLab from './practice/EffectLab';
import BakeTimer from './practice/BakeTimer';
import NoteBox from './practice/NoteBox';
import CourseFinder from "./practice/CourseFinder";
import ReadingList from './practice/ReadingList';

import SpecialDessertSection from './components/special/SpecialDessertSection';

function App() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tries, setTries] = useState(0);
  const [search, setSearch] = useState('');

  // Load cart from localStorage
  const [cartIds, setCartIds] = useState(() => {
    return JSON.parse(localStorage.getItem('cartIds') || '[]');
  });

  // Fetch products
  useEffect(() => {
    setLoading(true);
    setError('');

    fetch('/products.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Unable to load products. Please try again.');
        }

        return res.json();
      })
      .then((data) => {
        setAllProducts(data);

        const filtered = search.trim()
          ? data.filter((product) =>
              product.name.toLowerCase().includes(search.toLowerCase())
            )
          : data;

        setProducts(filtered);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [tries, search]);

  // Update browser tab title
 useEffect(() => {
  document.title = cartIds.length === 0
    ? 'Bake Box'
    : `Bake Box (${cartIds.length})`;
}, [cartIds]);

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem('cartIds', JSON.stringify(cartIds));
  }, [cartIds]);

  // Add or remove cart items
  function toggleCart(id) {
  console.log("Button clicked! Product ID:", id);

  setCartIds((currentIds) => {
    if (currentIds.includes(id)) {
      return currentIds.filter((cartId) => cartId !== id);
    }

    return [...currentIds, id];
  });
}

  // Calculate cart from all products
  const cartProducts = allProducts.filter((product) =>
    cartIds.includes(product.id)
  );

  const total = cartProducts.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <div>
      <ShopHeader cartCount={cartIds.length} />

      {loading && products.length === 0 && search === '' ? (
        <p>Loading the menu...</p>
      ) : error ? (
        <div>
          <p>{error}</p>
          <button onClick={() => setTries((t) => t + 1)}>
            Try again
          </button>
        </div>
      ) : (
        <>
          <ProductSection
            products={products}
            cartIds={cartIds}
            toggleCart={toggleCart}
            search={search}
            setSearch={setSearch}
            loading={loading}
          />

          <CartSummary
            cartProducts={cartProducts}
            total={total}
          />

          <ReviewSection />
          <OrderInfo />
          <Footer />
          <SpecialDessertSection />
        </>
      )}

      <EventLab />
      <WaterTracker />
      <FAQ />
      <StarRating />
      <CakeBuilder />
      <CartBadge />
      <StudyPlanner />
      <EffectLab />
      <BakeTimer />
      <NoteBox />
      <CourseFinder />
      <ReadingList />
    </div>
  );
}

export default App;
