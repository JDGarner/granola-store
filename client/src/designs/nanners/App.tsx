import { Route, Routes } from 'react-router-dom'
import { useScrollOnNavigate } from '../../shared/hooks'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { OrderSuccess } from './pages/OrderSuccess'
import { ProductPage } from './pages/ProductPage'
import './styles.css'

export default function App() {
  useScrollOnNavigate()

  return (
    <>
      <a
        href="#main"
        className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/order/success" element={<OrderSuccess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
