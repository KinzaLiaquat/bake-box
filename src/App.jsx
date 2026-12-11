
import { useState } from 'react'

import { products } from './data/products.js'

import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import OrderInfo from './components/order/OrderInfo'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'

import EventLab from './practice/EventLab'
import WaterTracker from './practice/WaterTracker'
import FAQ from './practice/FAQ'
import StarRating from './practice/StarRating'
import CakeBuilder from './practice/CakeBuilder'
import CartBadge from './practice/CartBadge'
import StudyPlanner from './practice/StudyPlanner'
import EffectLab from "./practice/EffectLab";
import TabTitle from "./practice/TabTitle";
import BakeTimer from "./practice/BakeTimer";
import NoteBox from "./practice/NoteBox";

import SpecialDessertSection from './components/special/SpecialDessertSection'

function App() {
  const [cartIds, setCartIds] = useState([])

  function toggleCart(id) {
    setCartIds((currentIds) => {
      if (currentIds.includes(id)) {
        return currentIds.filter((cartId) => cartId !== id)
      }

      return [...currentIds, id]
    })
  }

  const cartProducts = products.filter((product) =>
    cartIds.includes(product.id)
  )

  const total = cartProducts.reduce(
    (sum, product) => sum + product.price,
    0
  )

  return (
    <div>
      <ShopHeader cartCount={cartIds.length} />

      <ProductSection
        products={products}
        cartIds={cartIds}
        toggleCart={toggleCart}
      />

      <CartSummary
        cartProducts={cartProducts}
        total={total}
      />

      <ReviewSection />
      <OrderInfo />
      <Footer />

      <SpecialDessertSection />

      <EventLab />
      <WaterTracker />
      <FAQ />
      <StarRating />
      <CakeBuilder />
      <CartBadge />
      <StudyPlanner />
      <EffectLab />
      <TabTitle />
      <BakeTimer />
      <NoteBox />
    </div>
  )
}

export default App


