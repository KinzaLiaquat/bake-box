
import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import OrderInfo from './components/order/OrderInfo'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'
//import Broken from './Broken'

function App() {
  return (
    <div>
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <OrderInfo />
      <CartSummary />
      <Footer />
    </div>
  )
}

export default App
