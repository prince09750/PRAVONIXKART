import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/cartcontext';

const Navbar = ({ onSearch, onCartClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { cart, user, logout } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  // 🔥 LIVE SEARCH LOGIC: 
  // Jab bhi searchTerm badlega, hum parent (App.js) ko batayenge
  useEffect(() => {
    if (onSearch) {
      onSearch(searchTerm);
    }
  }, [searchTerm, onSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
    navigate('/'); 
  };

  return (
    <nav className="bg-[#2874f0] py-2.5 px-4 md:px-10 flex justify-center sticky top-0 z-[100] shadow-lg">
      <div className="max-w-[1400px] w-full flex items-center gap-4 md:gap-12">
        
        {/* Logo */}
        <Link to="/" className="flex flex-col group transition-transform active:scale-95 shrink-0">
          <span className="text-white font-black italic text-2xl tracking-tighter leading-none uppercase">
            Pravonix<span className="text-yellow-400">Kart</span>
          </span>
          <span className="text-[11px] text-blue-100 italic flex items-center gap-1 font-medium mt-0.5">
            Explore <span className="text-yellow-400 font-bold">Plus</span>
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/plus_aef861.png" 
              alt="plus" 
              className="w-3.5" 
            />
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-[720px] relative group">
          <form onSubmit={handleSubmit} className="bg-white rounded-[2px] flex items-center shadow-sm focus-within:shadow-xl transition-all">
            <input 
              type="text" 
              value={searchTerm}
              placeholder="Search for products, brands and more" 
              className="w-full px-5 py-2.5 text-sm outline-none text-gray-700 font-medium"
              onChange={(e) => setSearchTerm(e.target.value)} // Live update
            />
            
            {/* Clear Button (Optionally cross icon if search has text) */}
            {searchTerm && (
              <button 
                type="button" 
                onClick={() => setSearchTerm('')} 
                className="text-gray-400 hover:text-gray-600 px-2"
              >
                ✕
              </button>
            )}

            <button type="submit" className="pr-5 pl-2 text-[#2874f0] hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-10 text-white font-semibold">
          
          {user ? (
            <div className="relative group cursor-pointer min-w-max">
              <div className="flex items-center gap-1 hover:text-yellow-400 transition-colors py-2">
                <span className="text-[15px]">Hi, {user.name}</span>
                <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
              
              <div className="absolute top-full right-0 mt-0 w-36 bg-white rounded-sm shadow-2xl hidden group-hover:block border text-gray-800">
                <div className="py-1">
                  <div className="px-4 py-2 text-xs text-gray-400 uppercase font-bold border-b">Account</div>
                  <button onClick={logout} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 text-red-600 font-bold">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="bg-white text-[#2874f0] px-7 py-1.5 rounded-[1px] text-[15px] font-bold hover:bg-gray-100 transition-all active:scale-95"
            >
              Login
            </Link>
          )}
          
          <span className="hidden xl:block cursor-pointer hover:underline text-[15px]">Become a Seller</span>

          {/* Cart Icon */}
          <div onClick={onCartClick} className="relative flex items-center gap-2.5 group cursor-pointer select-none">
            <div className="relative transform group-hover:scale-110 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .315.114.363.274l3.358 11.23c.31 1.037 1.272 1.746 2.352 1.746H17.25a.75.75 0 0 0 0-1.5H9.709a.852.852 0 0 1-.84-.663l-.11-.368h9.006c.92 0 1.743-.586 2.05-1.453l1.838-5.19a.75.75 0 0 0-.583-.984l-14.805-1.63a.75.75 0 0 0-.83.673Z" />
                <path d="M7.5 21a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 21a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-yellow-400 text-[#2874f0] text-[11px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-[#2874f0] shadow-sm">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[16px] hidden md:block">Cart</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;