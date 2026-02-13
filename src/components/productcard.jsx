import React from 'react';
import { useCart } from '../context/cartcontext'; // Path check kar lena
import { toast } from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { cart, addToCart, removeFromCart } = useCart();

  // Check karo ki yeh product cart mein hai ya nahi aur uska count kitna hai
  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(product);
    if (quantity === 0) {
      toast.success(`${product.name} added to cart!`);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col relative">
      
      {/* 1. Badge: Agar quantity 0 se zyada hai toh card ke upar count dikhao */}
      {quantity > 0 && (
        <div className="absolute top-2 right-2 bg-[#2874f0] text-white text-[10px] font-bold h-6 w-6 flex items-center justify-center rounded-full shadow-md z-10 border-2 border-white">
          {quantity}
        </div>
      )}

      <div className="h-48 w-full flex items-center justify-center mb-4">
        <img src={product.image} alt={product.name} className="max-h-full object-contain" />
      </div>

      <h3 className="text-sm font-medium line-clamp-2 mb-2 h-10">{product.name}</h3>
      
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
        {product.oldPrice && (
          <span className="text-gray-400 line-through text-xs">₹{product.oldPrice.toLocaleString()}</span>
        )}
      </div>

      {/* 2. Dynamic Button Logic */}
      <div className="mt-auto">
        {quantity > 0 ? (
          /* Agar cart mein hai toh + and - controls dikhao */
          <div className="flex items-center justify-between border-2 border-[#fb641b] rounded-sm overflow-hidden">
            <button 
              onClick={() => removeFromCart(product.id)}
              className="bg-white text-[#fb641b] px-4 py-1.5 font-bold hover:bg-orange-50 transition-colors"
            >
              -
            </button>
            <span className="font-bold text-[#fb641b]">{quantity}</span>
            <button 
              onClick={handleAdd}
              className="bg-white text-[#fb641b] px-4 py-1.5 font-bold hover:bg-orange-50 transition-colors"
            >
              +
            </button>
          </div>
        ) : (
          /* Agar cart mein nahi hai toh simple Add button dikhao */
          <button 
            onClick={handleAdd}
            className="w-full bg-[#ff9f00] hover:bg-[#f39700] text-white py-2 rounded-sm font-bold shadow-sm transition-colors uppercase text-sm"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;