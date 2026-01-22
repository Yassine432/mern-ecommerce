import React from 'react'


function Navbar() {
  return (
    <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className="text-xl font-semibold tracking-tight text-slate-900">Ecommerce</span>
            </a>
          </div>

          {/* Center: Navigation links */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <a
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200 border-b-2 border-transparent hover:border-slate-900 pb-1"
            >
              Home Page
            </a>
            <a
              href="/cart"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200 border-b-2 border-transparent hover:border-slate-900 pb-1"
            >
              Cart Page
            </a>
          </div>

          {/* Right: Auth buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <a
              href="/login"
              className="px-4 py-1.5 text-sm font-medium text-slate-700 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200"
            >
              Log In
            </a>
            <a
              href="/register"
              className="px-4 py-1.5 text-sm font-medium !text-white bg-blue-600 rounded-full shadow-sm hover:bg-blue-700 hover:shadow-md transition-all duration-200"
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;