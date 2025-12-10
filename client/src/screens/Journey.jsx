import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../redux/actions/productAction";
import { addCartItem } from "../redux/actions/cartActions"; 
import { TbShoppingCartPlus } from "react-icons/tb"; 

// Import background image
import bgj from "../img/bgj.avif";

const CulinaryJourney = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  
  const productState = useSelector((state) => state.productSlice);
  const products = productState?.products || [];
  const loading = productState?.loading || false;

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const addToCart = (product) => {
    dispatch(addCartItem(product._id, 1));
    alert(`${product.name} added to cart!`); 
  };

  return (
    <div className="text-white font-[Poppins] min-h-screen">

      {/* Hero Section with Background Image */}
      <div className="relative">
        {/* Background Image Container */}
        <div 
          className="h-[55vh] sm:h-[60vh] md:h-[65vh] lg:h-[70vh] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgj})` }}
        >
          {/* Light Black Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          
          {/* Small gradient effect added - same as gallery */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#111] to-transparent"></div>
        </div>
        
        {/* Content - Search bar and heading */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4 sm:px-6 md:px-12 lg:px-20 z-10">
          {/* Search Bar */}
          <div className="w-full max-w-md sm:max-w-lg mx-auto mb-6 sm:mb-8">
            <div className="flex items-center bg-[#d2b48c] rounded-full shadow-md px-4 py-2 sm:py-3 focus-within:ring-2 focus-within:ring-orange-400 transition">
              <FaSearch className="text-white w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="ml-2 sm:ml-3 w-full outline-none bg-transparent text-white placeholder-white text-sm sm:text-lg"
              />
            </div>
          </div>
          
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#FFD700] text-center tracking-wide px-2">
            Culinary Journey
          </h1>
          <p className="mt-4 text-white/95 text-center text-lg sm:text-xl max-w-2xl mx-auto font-medium">
            Discover our exquisite collection of culinary delights
          </p>
        </div>
      </div>

      {/* Menu Section - Added pt-4 for consistency */}
      <div className="bg-[#111] pt-4">
        <div className="max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20">
          {loading ? (
            <p className="text-center text-gray-400 text-base sm:text-lg">Loading...</p>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
              {products
                .filter((item) =>
                  item.name?.toLowerCase().includes(search.toLowerCase())
                )
                .map((item, i) => {
                  const { name, images, price, desc } = item;
                  return (
                    <div
                      key={i}
                      className="bg-gradient-to-b from-[#1a1a1a] to-[#111] rounded-2xl overflow-hidden shadow-2xl hover:shadow-[#FFD700]/50 hover:scale-105 transition-transform duration-500"
                    >
                      {/* Smaller Image */}
                      <div className="w-full h-[200px] sm:h-[220px] md:h-[250px] lg:h-[280px] xl:h-[300px] overflow-hidden rounded-t-2xl">
                        <img
                          src={images}
                          alt={name}
                          className="w-full h-full object-cover object-center transform hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="p-4 sm:p-5 md:p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 sm:mb-3 gap-1 sm:gap-0">
                          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#FFD700]">
                            {name}
                          </h3>
                          <span className="text-sm sm:text-base md:text-lg font-bold text-gray-300">
                            Rs.{price}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm sm:text-base mb-3">{desc}</p>
                        <button
                          onClick={() => addToCart(item)}
                          className="w-full bg-[#FFD700] hover:bg-[#ffed4e] text-black font-semibold py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer text-sm sm:text-base"
                        >
                          <TbShoppingCartPlus size={18} className="sm:!w-5 sm:!h-5"/>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <p className="text-center text-gray-400 text-base sm:text-lg">
              No menu items available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CulinaryJourney;