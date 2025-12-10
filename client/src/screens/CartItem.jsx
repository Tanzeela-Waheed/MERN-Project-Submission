import { useDispatch } from 'react-redux';
import { addCartItem, removeCartItem } from '../redux/actions/cartActions';

const CartItem = ({ cartItem }) => {
  const { name, image, price, stock, qty, id, brand } = cartItem;
  const dispatch = useDispatch();

  return (
    <div className="flex bg-gradient-to-r from-[#A67B5B]/10 to-[#6F4E37]/10 rounded-2xl p-6 items-center mb-6 border border-[#A67B5B]/20 shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Golden Badge */}
      <div className="relative mr-6">
        <img
          className="rounded-xl w-20 h-20 object-cover border-2 border-[#A67B5B]/30 shadow-md"
          src={image}
          alt={name}
        />
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          {qty}
        </div>
      </div>
      
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-[#6F4E37] text-sm font-medium block mb-1">{brand}</span>
            <span className="font-semibold text-[#4B2E05] text-lg">{name}</span>
          </div>
          <button 
            onClick={() => dispatch(removeCartItem(id))}
            className="text-[#A67B5B] hover:text-red-500 text-xl font-light w-8 h-8 flex items-center justify-center hover:bg-red-50 rounded-full transition-all duration-200"
          >
            ×
          </button>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-[#6F4E37] text-sm font-medium">Quantity:</span>
            <select
              className="border border-[#A67B5B]/40 rounded-lg px-3 py-2 bg-white/80 text-[#4B2E05] focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all"
              value={qty}
              onChange={(e) => {
                dispatch(addCartItem(id, e.target.value));
              }}
            >
              {[...Array(stock).keys()].map((item) => (
                <option key={item + 1} value={item + 1}>
                  {item + 1}
                </option>
              ))}
            </select>
          </div>
          
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-[#6F4E37] font-semibold text-lg">{price} </span>
              <span className="text-amber-500">×</span>
              <span className="text-[#6F4E37] font-semibold">{qty}</span>
            </div>
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-xl border border-amber-200 shadow-sm">
              <span className="text-[#4B2E05] font-bold text-lg">Total: Rs.{price * qty} </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;