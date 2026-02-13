import React from 'react';
import { useCart } from '../context/cartcontext';
import { useNavigate, useLocation } from 'react-router-dom'; // ⬅️ useLocation add kiya
import { ChevronRight, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast'; // ⬅️ Feedback ke liye

const SideCart = () => {
  const { cart, addToCart, removeFromCart, user } = useCart(); // ⬅️ user fetch kiya
  const navigate = useNavigate();
  const location = useLocation(); // ⬅️ Current path yaad rakhne ke liye
  
  if (cart.length === 0) return null; 

  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const deliveryCharges = subtotal > 500 ? 0 : 40;
  const totalAmount = subtotal + deliveryCharges;

  // 🔥 Authentication Check Logic
  const handlePlaceOrder = () => {
    if (user) {
      // Agar user login hai, seedha checkout
      navigate('/checkout');
    } else {
      // Agar login nahi hai, login page par bhejo 
      // aur 'state' mein batao ki login ke baad kahan jaana hai
      toast.error("Please login to place your order");
      navigate('/login', { state: { from: location.pathname } }); 
    }
  };

  return (
    <div className="w-full flex flex-col h-full bg-white border-l shadow-lg">
      
      {/* 1. Header with Pricing Summary */}
      <div className="p-4 bg-[#2874f0] text-white shadow-md">
        <h3 className="text-[11px] uppercase font-bold tracking-widest opacity-80 mb-1">Price Details</h3>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>Price ({cart.length} items)</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery Charges</span>
            <span className={deliveryCharges === 0 ? "text-green-300 font-bold" : ""}>
              {deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
            </span>
          </div>
          <div className="border-t border-blue-400 mt-2 pt-2 flex justify-between items-center">
            <span className="font-bold text-base">Total Amount</span>
            <span className="font-black text-xl text-yellow-300 font-sans">₹{totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* 2. Items List (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-2 bg-gray-50 space-y-2">
        {cart.map(item => (
          <div key={item.id} className="bg-white p-2 rounded-sm border border-gray-100 flex gap-2">
            <img src={item.image} className="w-8 h-8 object-contain" alt="" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-medium truncate text-gray-800">{item.name}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[11px] font-bold">₹{item.price}</span>
                <div className="flex items-center border rounded scale-90">
                  <button onClick={() => removeFromCart(item.id)} className="px-1.5 bg-gray-50 text-xs">-</button>
                  <span className="px-2 text-[10px] font-bold">{item.quantity}</span>
                  <button onClick={() => addToCart(item)} className="px-1.5 bg-gray-100 text-xs">+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. 🔥 REAL "PLACE ORDER" SECTION */}
      <div className="p-3 bg-white border-t shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={handlePlaceOrder} // ⬅️ Ab function call hoga
          className="w-full bg-[#fb641b] hover:bg-[#e65a16] text-white py-3 rounded-sm font-bold text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-2 group shadow-lg active:scale-95"
        >
          <CreditCard size={16} />
          Place Order
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="text-[9px] text-gray-400 text-center mt-2 italic">
          Safe and Secure Payments. 100% Authentic products.
        </p>
      </div>

    </div>
  );
};

export default SideCart;