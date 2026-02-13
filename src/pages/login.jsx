import React, { useState } from 'react';
import { useCart } from '../context/cartcontext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, ShieldCheck, ShoppingBag, Loader2, CheckCircle2 } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState('input'); // 'input' or 'otp'
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState('');
  const [userEnteredOtp, setUserEnteredOtp] = useState('');
  
  const { login } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔥 Trigger OTP or Direct Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (isLogin) {
      // Login Logic (Simulated)
      setTimeout(() => {
        login({ name: formData.email.split('@')[0], email: formData.email });
        toast.success("Login Successful!");
        navigate(from, { replace: true });
        setIsLoading(false);
      }, 1000);
    } else {
      // Signup Logic: Send Real OTP via Nodemailer
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setOtpSent(generatedOtp);

      try {
        const res = await fetch('http://localhost:5000/api/send-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, otp: generatedOtp, name: formData.name })
        });

        if (res.ok) {
          toast.success("OTP sent to your email!");
          setStep('otp');
        } else {
          toast.error("Failed to send OTP. Check backend.");
        }
      } catch (err) {
        toast.error("Is your Backend Server running on port 5000?");
      } finally {
        setIsLoading(false);
      }
    }
  };

  // ✅ Verify OTP & Complete Signup
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (userEnteredOtp === otpSent) {
      setIsLoading(true);
      setTimeout(() => {
        login({ name: formData.name, email: formData.email });
        toast.success("Account Created Successfully!");
        navigate(from, { replace: true });
      }, 1000);
    } else {
      toast.error("Invalid OTP! Please check your email.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6] flex items-center justify-center p-4 font-sans relative">
      <div className="relative z-10 w-full max-w-[900px] flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Left Branding Panel */}
        <div className="w-full md:w-[38%] bg-[#2874f0] p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <Link to="/" className="flex flex-col mb-10 group">
              <span className="text-white font-black italic text-3xl tracking-tighter leading-none uppercase">
                Pravonix<span className="text-yellow-400">Kart</span>
              </span>
            </Link>
            <h2 className="text-2xl font-bold mb-3">
              {step === 'otp' ? 'Verify Email' : (isLogin ? 'Welcome Back!' : 'Create Account')}
            </h2>
            <p className="text-blue-100/80 bg-white/10 p-4 rounded-xl text-sm leading-relaxed backdrop-blur-sm border border-white/10">
              {step === 'otp' ? `We've sent a code to ${formData.email}` : (isLogin ? 'Login to access your orders and wishlist.' : 'Join us for exclusive deals.')}
            </p>
          </div>
          <div className="hidden md:block mt-6 self-center z-10">
            <img src="https://freepngimg.com/save/14056-ecommerce-png/510x450" alt="shopping" className="w-full max-w-[200px] drop-shadow-2xl animate-pulse" />
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-[62%] p-8 md:p-12 bg-white flex flex-col justify-center">
          {step === 'input' ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative"><User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" /><input type="text" name="name" required onChange={handleChange} className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2874f0]/20 outline-none text-sm" placeholder="John Doe" /></div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" /><input type="email" name="email" required onChange={handleChange} className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2874f0]/20 outline-none text-sm" placeholder="name@email.com" /></div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input type={showPassword ? "text" : "password"} name="password" required onChange={handleChange} className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2874f0]/20 outline-none text-sm" placeholder="••••••••" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="w-full bg-[#2874f0] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm uppercase">
                {isLoading ? <Loader2 className="animate-spin" /> : (isLogin ? 'Sign In' : 'Get OTP')} <ArrowRight size={16}/>
              </button>

              <button type="button" onClick={() => setIsLogin(!isLogin)} className="w-full text-gray-600 font-bold py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-sm">
                {isLogin ? 'Create an account' : 'Back to Login'}
              </button>
            </form>
          ) : (
            /* OTP Screen */
            <form onSubmit={handleVerifyOtp} className="space-y-8 animate-in fade-in duration-500 text-center">
              <CheckCircle2 className="mx-auto text-green-500" size={50} />
              <div>
                <h3 className="text-lg font-bold">Confirm your Email</h3>
                <p className="text-gray-400 text-sm">Enter the 6-digit code sent to your inbox.</p>
              </div>
              <input 
                type="text" 
                maxLength="6"
                required
                className="w-full text-center text-3xl font-black tracking-[15px] border-b-2 border-blue-500 outline-none pb-2"
                onChange={(e) => setUserEnteredOtp(e.target.value)}
              />
              <button disabled={isLoading} className="w-full bg-[#fb641b] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orange-600 transition-all uppercase">
                {isLoading ? <Loader2 className="animate-spin mx-auto" /> : 'Verify & Signup'}
              </button>
              <button type="button" onClick={() => setStep('input')} className="text-blue-600 text-sm font-bold">Edit Email Address</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;