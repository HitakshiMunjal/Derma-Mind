import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Header from './components/common/Header/Header'
import Footer from './components/common/Footer/Footer'
import Home from './components/pages/Home/Home'
import ProductExplorer from './components/pages/ProductExplorer/ProductExplorer'
import ProductDetail from './components/pages/ProductDetail/ProductDetail'
import Wishlist from './components/pages/Wishlist/Wishlist'
import SkinAnalysis from './components/pages/SkinAnalysis/SkinAnalysis'
import Auth from './components/pages/Auth/Auth'
import './App.css'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/analysis" element={<SkinAnalysis />} />
              <Route path="/products" element={<ProductExplorer />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Auth />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  )
}

export default App