import React, { useState } from 'react';
import { useCart } from '../context/cartcontext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Truck, CreditCard, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  // Address State
  const [formData, setFormData] = useState({
    name: '', phone: '', address: '', city: '', pincode: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 500 ? 0 : 40;

  const handleFinalOrder = (e) => {
    e.preventDefault();
    // Real app mein yahan API call hogi
    setIsOrdered(true);
    setTimeout(() => {
      clearCart(); // Cart khali karo
      navigate('/'); // Home par wapas bhejo
    }, 4000);
  };

  // Agar order success ho gaya toh ye dikhao
  if (isOrdered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle size={60} className="text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-8">Thank you for shopping with SMARTKART. Your order will be delivered soon.</p>
        <p className="text-sm text-blue-600 font-bold">Redirecting to Home...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 mb-6 hover:text-gray-800 transition-colors">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* 1. Address Form */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Truck className="text-blue-600" /> Delivery Address
          </h2>
          <form onSubmit={handleFinalOrder} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow-sm border">
            <input required placeholder="Full Name" className="p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
            <input required placeholder="Phone Number" className="p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            <div className="md:col-span-2">
              <textarea required placeholder="Full Address (House No, Building, Street)" className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" rows="3" onChange={(e) => setFormData({...formData, address: e.target.value})}></textarea>
            </div>
            <input required placeholder="City" className="p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => setFormData({...formData, city: e.target.value})} />
            <input required placeholder="Pincode" className="p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
            
            <div className="md:col-span-2 mt-4">
               <h3 className="font-bold mb-3 text-gray-700">Payment Method</h3>
               <div className="p-4 border-2 border-blue-100 bg-blue-50 rounded flex items-center gap-3">
                  <input type="radio" checked readOnly className="w-5 h-5 accent-blue-600" />
                  <div className="flex items-center gap-2 font-bold text-blue-800">
                     <CreditCard size={20} /> Cash on Delivery (COD)
                  </div>
               </div>
            </div>

            <button type="submit" className="md:col-span-2 mt-6 bg-[#fb641b] text-white py-4 rounded font-bold uppercase tracking-wider hover:bg-[#e65a16] shadow-lg transition-all active:scale-95">
              Confirm Order
            </button>
          </form>
        </div>

        {/* 2. Order Summary Container */}
        <div className="bg-white p-6 rounded-lg shadow-sm border h-fit sticky top-24">
          <h2 className="font-bold text-gray-400 uppercase text-xs mb-4 tracking-widest">Price Details</h2>
          <div className="space-y-3 border-b pb-4">
            <div className="flex justify-between text-gray-600">
              <span>Price ({cart.length} items)</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Charges</span>
              <span className={delivery === 0 ? "text-green-600 font-bold" : ""}>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-4 mb-6">
            <span className="text-lg font-bold text-gray-800">Total Amount</span>
            <span className="text-2xl font-black text-gray-900 font-sans">₹{(subtotal + delivery).toLocaleString()}</span>
          </div>
          
          <p className="text-[10px] text-green-600 font-bold bg-green-50 p-2 rounded text-center">
            You will save ₹{delivery > 0 ? 0 : 40} on delivery with this order!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;