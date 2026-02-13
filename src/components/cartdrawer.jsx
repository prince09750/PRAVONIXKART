import React from 'react';
import { useCart } from '../context/cartcontext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ChevronRight } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Price Calculation Logic
  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const deliveryCharges = subtotal > 500 ? 0 : 40;
  const totalAmount = subtotal + deliveryCharges;

  const handlePlaceOrder = () => {
    onClose(); // Drawer band karo
    navigate('/checkout'); // Checkout page pe bhejo
  };

  return (
    <>
      {/* Background Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[150] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose}
      />

      {/* Main Drawer Panel */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[200] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-[#2874f0] text-white">
          <div>
            <h2 className="text-lg font-bold">My Cart</h2>
            <p className="text-[10px] opacity-80 uppercase tracking-wider">{cart.length} Items</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-blue-600 rounded-full transition-colors">✕</button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <span className="text-6xl mb-4">🛒</span>
              <p className="font-medium text-lg">Your cart is empty!</p>
              <button onClick={onClose} className="mt-4 text-blue-600 font-bold">Shop Now</button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-3 rounded-sm border border-gray-100 shadow-sm">
                  <img src={item.image} className="w-20 h-20 object-contain border rounded p-1" alt="" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold line-clamp-2 text-gray-800">{item.name}</h4>
                    <p className="text-[#2874f0] font-bold mt-1">₹{item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border rounded overflow-hidden">
                        <button onClick={() => removeFromCart(item.id)} className="bg-gray-100 px-3 py-1 hover:bg-gray-200 font-bold">-</button>
                        <span className="px-4 text-sm font-bold bg-white">{item.quantity}</span>
                        <button onClick={() => addToCart(item)} className="bg-gray-100 px-3 py-1 hover:bg-gray-200 font-bold">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Price Details & Place Order */}
        {cart.length > 0 && (
          <div className="p-4 bg-white border-t shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
            <div className="space-y-2 mb-4 px-1">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery Charges</span>
                <span className={deliveryCharges === 0 ? "text-green-600 font-bold" : ""}>
                  {deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t mt-2">
                <span className="text-gray-900 font-bold">Total Amount</span>
                <span className="text-xl font-black text-gray-900 font-sans">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              className="w-full bg-[#fb641b] hover:bg-[#e65a16] text-white py-4 rounded-sm font-bold uppercase tracking-wide shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-95"
            >
              <CreditCard size={18} />
              Place Order
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;