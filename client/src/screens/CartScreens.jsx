import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';

const CartScreen = () => {                                              
  const cartState = useSelector((state) => state.cartSlice);
  const { loading, error, cartItems } = cartState || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-4 px-4 sm:px-6 lg:px-8 pt-18">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-2xl mb-2 sm:mb-4">
            <span className="text-xl sm:text-2xl text-white">🍽️</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-brown-900 mb-1 sm:mb-2">Your Delicacy List</h1>
          <p className="text-amber-700 text-sm sm:text-base">Savor your selected delicacies</p>
        </div>

        {loading ? (
          <div className="text-center py-10 sm:py-20">
            <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-amber-300 border-t-amber-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-amber-700 text-sm sm:text-lg">Curating your dining experience...</p>
          </div>
        ) : error ? (
          <div className="text-center py-10 sm:py-20">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 max-w-md mx-auto shadow-lg border border-amber-200">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600 text-lg sm:text-xl">
                ⚠️
              </div>
              <h3 className="text-lg sm:text-xl font-medium text-brown-900 mb-2">Something went wrong</h3>
              <p className="text-amber-700 mb-4 sm:mb-6">{error}</p>
              <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all duration-300">
                Try Again
              </button>
            </div>
          </div>
        ) : !cartItems || cartItems.length <= 0 ? (
          <div className="text-center py-10 sm:py-20">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 max-w-md mx-auto shadow-lg border border-amber-200">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600 text-2xl sm:text-3xl">
                🍴
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-brown-900 mb-2">Your cart awaits</h2>
              <p className="text-amber-700 mb-4 sm:mb-6">Begin your gastronomic adventure</p>
              <Link 
                to="/journey" 
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center"
              >
                Explore Our Menu
                <span className="ml-2 text-lg sm:text-xl">→</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-5 shadow-lg border border-amber-200">
                <div className="flex items-center justify-between mb-3 sm:mb-4 pb-2 border-b border-amber-100">
                  <div>
                    <h2 className="text-lg sm:text-xl font-medium text-brown-900">Your Selection</h2>
                    <p className="text-amber-700 text-xs sm:text-sm mt-0.5">Fine dining choices</p>
                  </div>
                  <div className="bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 px-2 sm:px-3 py-1 rounded-lg font-medium text-xs sm:text-sm border border-amber-200">
                    {cartItems.length} items
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-2">
                  {cartItems.map((cartItem) => (
                    <CartItem key={cartItem.id} cartItem={cartItem} />
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 flex flex-col gap-3">
                <OrderSummary />
                <div className="text-center">
                  <Link 
                    to="/journey" 
                    className="text-amber-700 hover:text-amber-800 font-medium inline-flex items-center text-sm sm:text-base transition-colors duration-200"
                  >
                    ← Continue Exploring
                  </Link>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CartScreen;
