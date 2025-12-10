import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import OrderSummary from './OrderSummary'; 
import ShippingInformation from './ShippingInformation'; 

const CheckoutScreen = () => {
    const navigate = useNavigate();
    
    const fullState = useSelector((state) => state);
    
    let cartItems = [];
    
    if (fullState.cart && fullState.cart.items) {
        cartItems = fullState.cart.items;
    } else if (fullState.cartSlice && fullState.cartSlice.items) {
        cartItems = fullState.cartSlice.items;
    } else if (fullState.cartReducer && fullState.cartReducer.items) {
        cartItems = fullState.cartReducer.items;
    }
    
    const isLoggedIn = localStorage.getItem('token') || localStorage.getItem('user');
    
    if (!isLoggedIn) {
        localStorage.setItem('redirectAfterLogin', '/checkout');
        navigate('/login');
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-6 px-4">
            <div className="max-w-6xl mx-auto w-full">
                {/* Header - LAPTOP OPTIMIZED */}
                <div className="mb-6 text-center">
                    <h1 className="text-3xl font-bold text-amber-900 mb-2">Checkout</h1>
                    <p className="text-amber-700">Complete your order</p>
                    
                    {/* Progress Steps - COMPACT FOR LAPTOP */}
                    <div className="flex justify-center items-center mt-4">
                        <div className="flex items-center">
                            <div className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                1
                            </div>
                            <span className="ml-2 text-sm font-medium text-green-600">Cart</span>
                        </div>
                        
                        <div className="w-12 h-1 bg-green-600 mx-2"></div>
                        
                        <div className="flex items-center">
                            <div className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                2
                            </div>
                            <span className="ml-2 text-sm font-medium text-green-600">Login</span>
                        </div>
                        
                        <div className="w-12 h-1 bg-green-600 mx-2"></div>
                        
                        <div className="flex items-center">
                            <div className="w-7 h-7 bg-amber-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                3
                            </div>
                            <span className="ml-2 text-sm font-medium text-amber-700">Shipping</span>
                        </div>
                        
                        <div className="w-12 h-1 bg-gray-300 mx-2"></div>
                        
                        <div className="flex items-center">
                            <div className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 text-sm font-bold">
                                4
                            </div>
                            <span className="ml-2 text-sm font-medium text-gray-500">Confirm</span>
                        </div>
                    </div>
                </div>
                
                {/* Main Content - LAPTOP OPTIMIZED */}
                <div className="flex flex-col xl:flex-row gap-6">
                    {/* Left Column - Shipping Information */}
                    <div className="xl:w-7/12 w-full">
                        <div className="bg-white rounded-xl shadow-lg p-5 mb-5">
                            <div className="flex items-center mb-4">
                                <div className="w-9 h-9 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                                    <span className="text-amber-700 font-bold">✓</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Shipping Information</h2>
                            </div>
                            <div className="mb-2">
                                <p className="text-gray-600 mb-3">
                                    Please provide your delivery address and contact information.
                                </p>
                                <ShippingInformation />
                            </div>
                        </div>
                        
                        {/* Order Items Preview */}
                        <div className="bg-white rounded-xl shadow-lg p-5">
                            <h3 className="text-lg font-bold text-gray-800 mb-3">Your Order Items</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="text-gray-600 text-sm">Items in cart:</span>
                                    <span className="font-medium text-sm">{cartItems.length} items</span>
                                </div>
                                <div className="text-center py-2">
                                    <p className="text-amber-600 text-sm">
                                        Items will be shown after you fill shipping information
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column - Order Summary */}
                    <div className="xl:w-5/12 w-full mt-5 xl:mt-0">
                        <div className="sticky top-4">
                            <OrderSummary checkoutScreen={true} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutScreen;