import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import Career from './pages/Career'
import CareerApply from './pages/CareerApply'
import Offer from './pages/Offer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'
import QuoteForm from './components/QuoteForm'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main" className="sr-only z-[60] bg-signal px-4 py-2 font-semibold text-onsignal focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career/career-openings" element={<Career />} />
          <Route path="/career/apply" element={<CareerApply />} />
          <Route path="/quote" element={<QuoteForm key="general" id="general" />} />
          <Route path="/searcharbitragesquote" element={<QuoteForm key="search-arbitrage" id="search-arbitrage" />} />
          <Route path="/socialmediamarketingquote" element={<QuoteForm key="social-media-marketing" id="social-media-marketing" />} />
          <Route path="/monetisationquote" element={<QuoteForm key="monetisation" id="monetisation" />} />
          <Route path="/offer" element={<Offer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
