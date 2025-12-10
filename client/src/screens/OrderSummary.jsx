import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';  

const OrderSummary = ({ checkoutScreen = false }) => {
  const navigate = useNavigate();
  const { subtotal, shipping } = useSelector((state) => state.cartSlice);
  const total = subtotal + shipping;

  const handleCheckoutClick = () => {
    // Check if user is logged in - ALL POSSIBLE TOKENS CHECK
    const isLoggedIn = localStorage.getItem('token') || localStorage.getItem('user') || localStorage.getItem('auth');
    
    console.log('Checkout clicked. Logged in?', isLoggedIn);
    
    if (!isLoggedIn) {
      // Store that user came from checkout
      console.log('Setting redirectAfterLogin to /checkout');
      localStorage.setItem('redirectAfterLogin', '/checkout');
      navigate('/login');
    } else {
      console.log('Already logged in, going to /checkout');
      navigate('/checkout');
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#A67B5B] to-[#6F4E37] text-white rounded-2xl p-4 sm:p-6 shadow-2xl border border-amber-300/20">
      <h2 className="text-xl sm:text-2xl font-medium mb-4 sm:mb-6 text-center">Order Summary</h2>

      <div className="space-y-2 sm:space-y-4 mb-6 sm:mb-8">
        <div className="flex justify-between items-center py-2 sm:py-3 border-b border-amber-300/30">
          <div>
            <span className="font-medium text-sm sm:text-base">Subtotal</span>
            <p className="text-amber-100 text-xs sm:text-sm">Items total</p>
          </div>
          <span className="font-semibold text-sm sm:text-lg">Rs. {subtotal}</span>
        </div>
        
        <div className="flex justify-between items-center py-2 sm:py-3 border-b border-amber-300/30">
          <div>
            <span className="font-medium text-sm sm:text-base">Shipping</span>
            <p className="text-amber-100 text-xs sm:text-sm">Premium delivery</p>
          </div>
          <span className="font-semibold text-sm sm:text-lg">Rs. {shipping} </span>
        </div>
        
        <div className="flex justify-between items-center pt-2 sm:pt-4">
          <div>
            <span className="text-base sm:text-xl font-semibold">Total Amount</span>
            <p className="text-amber-100 text-xs sm:text-sm">Inclusive of all charges</p>
          </div>
          <span className="text-xl sm:text-2xl font-bold text-amber-300">Rs. {total}</span>
        </div>
      </div>

      {!checkoutScreen && (
        <button 
          onClick={handleCheckoutClick}
          className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-[#4B2E05] py-2.5 sm:py-3 rounded-xl font-bold text-lg sm:text-base shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Proceed to Checkout
        </button>
      )}

      <div className="text-center mt-4 sm:mt-6 pt-2 sm:pt-4 border-t border-amber-300/30">
        <p className="text-amber-200 text-xs sm:text-sm flex items-center justify-center gap-2">
          <span className="text-amber-300">⭐</span>
          Premium Secure Payment
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;