// import { Link } from 'react-router-dom';
// import { TbShoppingCart } from 'react-icons/tb';
// import { useSelector } from 'react-redux';

// const Header = () => {
//   const { cartItems } = useSelector((state) => state.cart);

//   return (
//     <nav className="flex items-center justify-between flex-wrap p-4 bg-gray-100 text-gray-900 shadow-md">
//       <div>
//         <Link to="/" className="text-xl font-bold text-cyan-600">
//           Bite N Spice
//         </Link>
//       </div>

//       <div className="flex items-center gap-6">
//         {/* Products Link */}
//         <Link to="/products" className="hover:text-cyan-600 font-medium">
//           Our Dishes
//         </Link>
        
//         {/* Cart Icon */}
//         <div className="relative">
//           <Link to="/cart" className="p-2 hover:bg-gray-200 rounded transition">
//             <TbShoppingCart size="20px" />
//           </Link>
//           {cartItems.length > 0 && (
//             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
//               {cartItems.length}
//             </span>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Header;