
import { useState } from 'react'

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

import SpecialDessertSection from './components/special/SpecialDessertSection'

function App() {

  // TASK 1: Cart state
  const [cartIds, setCartIds] = useState([])

  // TASK 1: Toggle cart function
  function toggleCart(id) {
    setCartIds((currentIds) => {
      if (currentIds.includes(id)) {
        return currentIds.filter((cartId) => cartId !== id)
      }

      return [...currentIds, id]
    })
  }

  return (
    <div>
      <ShopHeader />

      <ProductSection
        cartIds={cartIds}
        toggleCart={toggleCart}
      />

      <ReviewSection />
      <OrderInfo />
      <CartSummary />
      <Footer />

      <SpecialDessertSection />

      <EventLab />
      <WaterTracker />
      <FAQ />
      <StarRating />
      <CakeBuilder />
      <CartBadge />
      <StudyPlanner />
    </div>
  )
}

export default App
