// import { Link } from 'react-router-dom';
// import { TbShoppingCart } from 'react-icons/tb';
// import { useSelector } from 'react-redux';

// const Header = () => {
//   const { cartItems } = useSelector((state) => state.cart);

//   return (
//     <nav className="flex items-center justify-between flex-wrap p-4 bg-gray-100 text-gray-900">
//       <div>
//         <Link to="/" className="text-xl font-bold">
//           Your Store
//         </Link>
//       </div>

//       <div className="flex items-center gap-4">
//         <Link to="/products" className="hover:text-cyan-600">
//           Products
//         </Link>
        
//         <div className="relative">
//           <Link to="/cart" className="p-2 hover:bg-gray-200 rounded">
//             <TbShoppingCart size="20px" />
//           </Link>
//           {cartItems.length > 0 && (
//             <span className="absolute font-bold italic -top-2 -right-2 text-sm text-red-500">
//               {cartItems.length}
//             </span>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Header;