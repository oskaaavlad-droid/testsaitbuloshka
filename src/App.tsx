import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import PageIntro from './components/PageIntro'
import FlightLayer from './components/FlightLayer'
import { useCart } from './lib/cart'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const Catalog = lazy(() => import('./pages/Catalog'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Confirmation = lazy(() => import('./pages/Confirmation'))
const Story = lazy(() => import('./pages/Story'))
const Craft = lazy(() => import('./pages/Craft'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Contact = lazy(() => import('./pages/Contact'))
const Track = lazy(() => import('./pages/Track'))

function RouteFallback() {
  return (
    <div className="route-fallback" aria-hidden="true">
      <span className="route-fallback__bun" />
      <span className="route-fallback__bun" />
      <span className="route-fallback__bun" />
    </div>
  )
}

export default function App() {
  const { getBasketRect } = useCart()
  const location = useLocation()
  const [introDone, setIntroDone] = useState(() => {
    try {
      return sessionStorage.getItem('buloshka:intro-shown') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const onDone = () => setIntroDone(true)
    window.addEventListener('buloshka:intro-done', onDone)
    // for reduced-motion or a re-mount after the intro already played
    if (sessionStorage.getItem('buloshka:intro-shown') === '1') setIntroDone(true)
    return () => window.removeEventListener('buloshka:intro-done', onDone)
  }, [])

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
      }
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <div className={`app-shell ${introDone ? 'is-ready' : ''}`}>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <div className="route-fade" key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order/:number" element={<Confirmation />} />
                <Route path="/story" element={<Story />} />
                <Route path="/craft" element={<Craft />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/track" element={<Track />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </Suspense>
        </Layout>
      </div>
      <FlightLayer getBasketRect={getBasketRect} />
      <PageIntro />
    </>
  )
}
