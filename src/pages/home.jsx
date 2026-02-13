import React, { useState, useEffect } from 'react';
import ProductCard from "../components/productcard";
import SideCart from "../components/sidecart";
import FilterSidebar from "../components/filtersidebar";
import { useCart } from '../context/cartcontext';

const Home = ({ searchTerm }) => { // ⬅️ searchTerm as a prop
  const { cart } = useCart();
  const [allProducts, setAllProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");

  // 1. Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=100');
        const data = await response.json();
        const formatted = data.products.map(item => ({
          id: item.id,
          name: item.title,
          price: Math.floor(item.price * 82),
          image: item.thumbnail,
          rating: item.rating,
          category: item.category
        }));
        setAllProducts(formatted);
        setDisplayProducts(formatted);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 2. 🔥 Triple Action Filter: Search + Category + Sort
  useEffect(() => {
    let temp = [...allProducts];

    // ✅ A. Search Filter
    if (searchTerm) {
      temp = temp.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // ✅ B. Category Filter
    if (selectedCategory !== "All") {
      temp = temp.filter(p => p.category === selectedCategory);
    }

    // ✅ C. Price Sort
    if (sortBy === "lowHigh") {
      temp.sort((a, b) => a.price - b.price);
    } else if (sortBy === "highLow") {
      temp.sort((a, b) => b.price - a.price);
    }

    setDisplayProducts(temp);
  }, [searchTerm, selectedCategory, sortBy, allProducts]); // Charon pe nazar rakho

  const categories = ["All", ...new Set(allProducts.map(p => p.category))];

  if (loading) return <div className="p-20 text-center font-bold">Loading Store...</div>;

  return (
    <div className="flex w-full min-h-screen bg-[#f1f3f6]">
      <FilterSidebar 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setSortBy={setSortBy}
      />

      <main className="flex-1 p-4">
        {/* Search Results Header */}
        {searchTerm && (
          <div className="mb-4 text-gray-600">
            Results for "<span className="font-bold text-blue-600">{searchTerm}</span>" 
            <span className="ml-2 text-xs">({displayProducts.length} items found)</span>
          </div>
        )}

        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 ${cart.length > 0 ? 'lg:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-4'} gap-4`}>
          {displayProducts.length > 0 ? (
            displayProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-lg shadow-sm">
              <p className="text-gray-400 text-lg">No products found for this search.</p>
            </div>
          )}
        </div>
      </main>

      {cart.length > 0 && (
        <aside className="hidden lg:block w-56 sticky top-16 h-[calc(100vh-64px)] border-l bg-white">
          <SideCart />
        </aside>
      )}
    </div>
  );
};

export default Home;