import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, Users, DollarSign } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../context/auth";
import { fetchAllProducts } from "../../redux/actions/productAction";
import { handleDelete } from "./ManageFood";
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, products } = useSelector((state) => state.productSlice);
  const [auth, setAuth] = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Ek page par 10 items dikhenge

   useEffect(() => {
    const userData = localStorage.getItem("auth");
    if (!userData) {
      navigate("/login");
      return;
    }
  }, [navigate]);

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, []);

  useEffect(() => {
    if (!auth) window.location.href = "/login";
  }, [auth]);

  // ============ SIMPLE PAGINATION LOGIC ============
  // 1. Total pages calculate karo
  const totalPages = Math.ceil(products.length / itemsPerPage);
  
  // 2. Current page ke items nikaalo
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = products.slice(startIndex, endIndex);
  
  // 3. Simple next/prev functions
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  // ============ END PAGINATION LOGIC ============

  const logout = () => {
    setAuth(null);
    localStorage.removeItem("auth");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#121212] text-white py-5">

      {/* Sidebar - Same as before */}
      <aside className="w-full md:w-56 bg-[#1A1A1A] p-4 md:p-6 border-b md:border-b-0 md:border-r border-gray-800 flex flex-col gap-2 md:gap-3">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#E0B97E] mb-2 md:mb-6">🍴 Bite N Spice</h2>
        <nav className="flex flex-col gap-1 md:gap-2 text-sm md:text-base">
          <a href="#" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Dashboard</a>
          <Link to="/dashboard/addFood" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Add Dish</Link>
          <a href="#" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Manage Menu</a>
          <a href="#" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Orders</a>
          <a href="#" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Customers</a>
          <a href="#" className="hover:bg-[#E0B97E] hover:text-black px-2 py-1 rounded-lg transition">Settings</a>
        </nav>
        <button
          onClick={logout}
          className="bg-[#E63946] hover:bg-[#ff4d5a] py-1 text-sm md:text-base rounded-lg font-semibold transition mt-2"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#181818] p-2 md:p-6 overflow-x-auto">

        {/* Header - Same */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 md:mb-6 gap-2 md:gap-0">
          <h1 className="text-xl md:text-2xl font-bold text-[#E0B97E]">Dashboard Overview</h1>
          <Link
            to="/dashboard/addFood"
            className="bg-[#E0B97E] text-black px-2 md:px-3 py-3 rounded-lg font-semibold hover:bg-[#ffda9f] text-xs md:text-sm"
          >
            + Add New Dish
          </Link>
        </div>

        {/* Stats Section - Same */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-6">
          <div className="bg-[#222] p-2 md:p-4 rounded-lg shadow border border-gray-700">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="text-[#E0B97E] w-5 h-5" />
              <h2 className="text-gray-300 text-xs md:text-sm uppercase">Total Dishes</h2>
            </div>
            <p className="text-xl md:text-2xl font-bold text-[#E0B97E] mt-1">{products.length}</p>
          </div>

          <div className="bg-[#222] p-2 md:p-4 rounded-lg shadow border border-gray-700">
            <div className="flex items-center gap-2">
              <Users className="text-[#E0B97E] w-5 h-5" />
              <h2 className="text-gray-300 text-xs md:text-sm uppercase">Total Orders</h2>
            </div>
            <p className="text-xl md:text-2xl font-bold text-[#E0B97E] mt-1">142</p>
          </div>

          <div className="bg-[#222] p-2 md:p-4 rounded-lg shadow border border-gray-700">
            <div className="flex items-center gap-2">
              <DollarSign className="text-[#E0B97E] w-5 h-5" />
              <h2 className="text-gray-300 text-xs md:text-sm uppercase">Revenue</h2>
            </div>
            <p className="text-xl md:text-2xl font-bold text-[#E0B97E] mt-1">PKR 3.4M</p>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-[#1F1F1F] rounded-lg shadow p-2 md:p-4 border border-gray-700 overflow-x-auto">
          <h2 className="text-lg md:text-xl font-semibold text-[#E0B97E] mb-2 md:mb-4">Manage Menu</h2>

          <table className="w-full text-left border-collapse min-w-[500px] md:min-w-full text-xs md:text-sm">
            <thead>
              <tr className="bg-[#2a2a2a] text-[#E0B97E]">
                <th className="p-1 md:p-2">#</th>
                <th className="p-1 md:p-2">Dish Name</th>
                <th className="p-1 md:p-2">Description</th>
                <th className="p-1 md:p-2">Price</th>
                <th className="p-1 md:p-2">Category</th>
                <th className="p-1 md:p-2">Availability</th>
                <th className="p-1 md:p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Yahan sirf currentItems use karo */}
              {currentItems.map((item, index) => (
                <tr key={item._id || index} className="border-b border-gray-700 hover:bg-[#2a2a2a] transition">
                  <td className="p-1 md:p-2">{startIndex + index + 1}</td>
                  <td className="p-1 md:p-2">{item.name}</td>
                  <td className="p-1 md:p-2 max-w-[120px] sm:max-w-[200px] truncate">{item.desc}</td>
                  <td className="p-1 md:p-2">{item.price}</td>
                  <td className="p-1 md:p-2">Fast Food</td>
                  <td className="p-1 md:p-2 text-green-400">Available</td>
                  <td className="p-1 md:p-2 flex flex-col sm:flex-row justify-center gap-1 md:gap-2">
                    <Link to={`/update/${item._id}`} className="bg-yellow-500 text-black px-1 md:px-2 py-1 rounded hover:bg-yellow-400 text-xs md:text-sm">Edit</Link>
                    <button onClick={() => handleDelete(item._id)} className="bg-red-600 text-white px-1 md:px-2 py-1 rounded hover:bg-red-500 text-xs md:text-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ============ SIMPLE PAGINATION CONTROLS ============ */}
          {products.length > itemsPerPage && (
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
              
              {/* Previous Button */}
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg ${currentPage === 1 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-[#2a2a2a] hover:bg-[#E0B97E] hover:text-black text-white'}`}
              >
                Previous
              </button>

              {/* Page Info */}
              <div className="text-gray-300">
                Page <span className="text-[#E0B97E] font-bold">{currentPage}</span> of <span className="text-[#E0B97E] font-bold">{totalPages}</span>
                <span className="ml-4 text-gray-400">
                  (Showing {startIndex + 1} to {Math.min(endIndex, products.length)} of {products.length} items)
                </span>
              </div>

              {/* Next Button */}
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg ${currentPage === totalPages 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-[#2a2a2a] hover:bg-[#E0B97E] hover:text-black text-white'}`}
              >
                Next
              </button>

            </div>
          )}
        </div>

      </main>
    </div>
  );
};

export default Dashboard;