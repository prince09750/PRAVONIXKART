// ... (aapka pura purana code rahega, bas handleSubmit change hoga)

const { login } = useCart(); // useCart import karein
const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  // Real logic: User ka data object banaya
  const userData = {
    name: formData.name || formData.email.split('@')[0], // Agar signup hai toh naam, warna email se naam nikala
    email: formData.email,
  };

  login(userData); // ✅ Context update kiya
  alert(`Welcome, ${userData.name}!`);
  navigate('/'); // ✅ Seedha Home par bhej diya
};