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
import Keychain from './pages/Keychain';
import AccessoryDetail from './pages/AccessoryDetail';
import AboutUs from './pages/AboutUs';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Unboxing from './pages/Unboxing';

export default function App() {
  return (
    <Router>
      <div className="relative z-0 flex min-h-screen flex-col text-stone-900">
        <div className="page-atmosphere" aria-hidden />
        <Navbar />

        <main className="relative z-10 flex w-full flex-1 flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/character/:id" element={<CharacterDetail />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/category" element={<Category />} />
            <Route path="/category/phone-case/:id" element={<AccessoryDetail kind="phone-case" />} />
            <Route path="/category/phone-case" element={<PhoneCase />} />
            <Route path="/category/keychain/:id" element={<AccessoryDetail kind="keychain" />} />
            <Route path="/category/keychain" element={<Keychain />} />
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


