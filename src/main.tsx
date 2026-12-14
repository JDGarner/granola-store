import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { designs, getActiveDesign } from './designs'
import { DesignSwitcher } from './designs/DesignSwitcher'
import { CartProvider } from './shared/cart'

const active = getActiveDesign()
const App = designs[active].App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <Suspense fallback={null}>
          <App />
        </Suspense>
        <DesignSwitcher active={active} />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
