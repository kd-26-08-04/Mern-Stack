import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import ShopPage from './pages/ShopPage';
import AdminDashboard from './pages/AdminDashboard';
import StoreDashboard from './pages/StoreDashboard';
import StoreProfile from './pages/StoreProfile';

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 text-gray-900">
        {/* Global Header (Amazon-like) */}
        <header className="w-full">
          {/* Top bar */}
          <div className="bg-[#131921] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              {/* Logo */}
              <Link to="/" className="text-2xl font-extrabold tracking-tight">ShopRating</Link>

              {/* Search */}
              <div className="hidden md:flex flex-1 max-w-3xl mx-6">
                <div className="flex w-full">
                  <input
                    type="text"
                    placeholder="Search shops, categories..."
                    className="flex-1 rounded-l-md px-4 py-2 text-gray-900 focus:outline-none"
                  />
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 rounded-r-md">Search</button>
                </div>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-6 text-sm">
                <Link to="/profile" className="hover:underline">
                  <div className="leading-tight">
                    <div className="text-gray-300">Hello,</div>
                    <div className="font-semibold">Profile</div>
                  </div>
                </Link>
                <Link to="/signin" className="hover:underline">
                  <div className="leading-tight">
                    <div className="text-gray-300">Returns</div>
                    <div className="font-semibold">& Orders</div>
                  </div>
                </Link>
                <Link to="/" className="relative font-semibold hover:underline">Cart</Link>
              </div>
            </div>
          </div>

          {/* Secondary nav */}
          <div className="bg-[#232f3e] text-gray-200 text-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center gap-6 overflow-x-auto">
              <Link to="/" className="whitespace-nowrap hover:text-white">Today's Deals</Link>
              <Link to="/" className="whitespace-nowrap hover:text-white">Customer Service</Link>
              <Link to="/" className="whitespace-nowrap hover:text-white">Registry</Link>
              <Link to="/" className="whitespace-nowrap hover:text-white">Gift Cards</Link>
              <Link to="/" className="whitespace-nowrap hover:text-white">Sell</Link>
            </div>
          </div>
        </header>

        {/* App Body */}
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/signin" element={<Signin/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/shop/:id" element={<ShopPage/>} />
            <Route path="/admin" element={<AdminDashboard/>} />
            <Route path="/store" element={<StoreDashboard/>} />
            <Route path="/profile" element={<StoreProfile/>} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-[#232f3e] text-gray-300 py-10 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <div className="font-semibold mb-2">Get to Know Us</div>
              <ul className="space-y-1">
                <li>About</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Make Money</div>
              <ul className="space-y-1">
                <li>Sell products</li>
                <li>Advertise</li>
                <li>Affiliate</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Payment Products</div>
              <ul className="space-y-1">
                <li>Business Card</li>
                <li>ShopPay</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Help</div>
              <ul className="space-y-1">
                <li>Support</li>
                <li>Shipping</li>
                <li>Returns</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-gray-400">© {new Date().getFullYear()} ShopRating</div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
