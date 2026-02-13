import React from 'react';
import { X } from 'lucide-react';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  categories, 
  selectedCategory, 
  setSelectedCategory, 
  setSortBy 
}) => {
  return (
    <>
      {/* Overlay for Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[110] xl:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside className={`
        fixed inset-y-0 left-0 z-[120] w-48 bg-white p-6 border-r transition-transform duration-300 ease-in-out
        xl:sticky xl:top-16 xl:h-[calc(100vh-64px)] xl:translate-x-0 xl:z-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-800 uppercase tracking-wider text-xs border-b pb-2 flex-1">Filters</h3>
          <button onClick={onClose} className="xl:hidden p-1 hover:bg-gray-100 rounded-full">
            <X size={20} />
          </button>
        </div>
        
        {/* Sort Section */}
        <div className="mb-8">
          <p className="text-[11px] font-bold text-gray-400 uppercase mb-3">Sort by Price</p>
          <div className="space-y-3">
            <label className="flex items-center gap-3 text-sm cursor-pointer group">
              <input type="radio" name="sort" onChange={() => { setSortBy("lowHigh"); onClose(); }} className="w-4 h-4 accent-[#2874f0]" />
              <span className="group-hover:text-[#2874f0]">Price: Low to High</span>
            </label>
            <label className="flex items-center gap-3 text-sm cursor-pointer group">
              <input type="radio" name="sort" onChange={() => { setSortBy("highLow"); onClose(); }} className="w-4 h-4 accent-[#2874f0]" />
              <span className="group-hover:text-[#2874f0]">Price: High to Low</span>
            </label>
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-8">
          <p className="text-[11px] font-bold text-gray-400 uppercase mb-3">Categories</p>
          <div className="space-y-3">
            {categories.map(cat => (
              <label key={cat} className="flex items-center gap-3 text-sm cursor-pointer group capitalize">
                <input 
                  type="radio" 
                  name="category" 
                  checked={selectedCategory === cat}
                  onChange={() => { setSelectedCategory(cat); onClose(); }} 
                  className="w-4 h-4 accent-[#2874f0]" 
                />
                <span className="group-hover:text-[#2874f0]">{cat}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;