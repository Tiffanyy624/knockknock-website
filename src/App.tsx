/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import CharacterDetail from './pages/CharacterDetail';
import Collection from './pages/Collection';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Category from './pages/Category';
import PhoneCase from './pages/PhoneCase';
import Bag from './pages/Bag';
import AboutUs from './pages/AboutUs';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Unboxing from './pages/Unboxing';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/character/:id" element={<CharacterDetail />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/category" element={<Category />} />
            <Route path="/category/phone-case" element={<PhoneCase />} />
            <Route path="/category/bag" element={<Bag />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/unboxing" element={<Unboxing />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}


