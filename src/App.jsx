
import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import OrderInfo from './components/order/OrderInfo'
import CartSummary from './components/order/CartSummary'
import Footer from './components/layout/Footer'
import EventLab from './practice/EventLab';
import WaterTracker from './practice/WaterTracker';
import FAQ from './practice/FAQ';
import StarRating from './practice/StarRating';
import CakeBuilder from './practice/CakeBuilder';
import CartBadge from './practice/CartBadge';
import StudyPlanner from './practice/StudyPlanner';
//import Broken from './Broken'
import SpecialDessertSection from './components/special/SpecialDessertSection'

function App() {
  return (
    <div>
      <ShopHeader />
      <ProductSection />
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
      <useState />
      <StudyPlanner />
    </div>
  )
}

export default App
