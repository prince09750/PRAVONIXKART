import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider, useCart } from "./context/cartcontext"; 

// Components & Pages
import Navbar from './components/navbar';
import Home from './pages/home';
import Login from './pages/login';
import Checkout from './pages/checkout';
import CartDrawer from './components/cartdrawer';

// ✅ Protected Route Component: Jo login check karega
const ProtectedRoute = ({ children }) => {
  const { user } = useCart();
  const location = useLocation();

  if (!user) {
    // Agar user login nahi hai, toh login page par bhejo 
    // aur location state mein save karo taaki login ke baad wapas yahan aa sake
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const AppRoutes = ({ searchTerm, setSearchTerm, isCartOpen, setIsCartOpen }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onSearch={(term) => setSearchTerm(term)} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <Routes>
        <Route path="/" element={<Home searchTerm={searchTerm} />} />
        <Route path="/login" element={<Login />} /> 
        
        {/* ✅ Proper Protected Checkout */}
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <Router>
        <Toaster 
          position="bottom-center" 
          toastOptions={{
            style: { background: '#333', color: '#fff', fontSize: '14px' }
          }} 
        /> 
        
        <AppRoutes 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
        />
      </Router>
    </CartProvider>
  );
};

export default App; 