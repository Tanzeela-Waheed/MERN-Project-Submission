import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaHistory, FaPrint } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { resetCart } from '../redux/actions/cartActions';

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [order, setOrder] = useState(null);
    
    useEffect(() => {
        if (location.state?.order) {
            setOrder(location.state.order);
            dispatch(resetCart());
            localStorage.removeItem('cart');
        } else {
            navigate('/');
        }
    }, [location, navigate, dispatch]);

    if (!order) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4">
                <div className="text-amber-600">Loading order details...</div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 py-6 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Success Header - COMPACT */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3">
                        <FaCheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-green-800">Order Confirmed!</h1>
                    <p className="text-green-600 mt-1">Thank you for your order</p>
                    <div className="mt-3 inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                        Order ID: {order.orderId}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {/* Left Column - Order Details */}
                    <div className="lg:col-span-2 space-y-5">
                        {/* Order Summary Card */}
                        <div className="bg-white rounded-xl shadow-lg p-5">
                            <h2 className="text-xl font-semibold text-gray-800 mb-3">Order Summary</h2>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 text-sm">Order Date:</span>
                                    <span className="font-medium text-sm">{formatDate(order.orderDate)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 text-sm">Order Status:</span>
                                    <span className="font-medium text-green-600 text-sm">Confirmed</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 text-sm">Estimated Delivery:</span>
                                    <span className="font-medium text-sm">{order.estimatedDelivery}</span>
                                </div>
                                <div className="flex justify-between font-bold border-t pt-3">
                                    <span>Total Amount:</span>
                                    <span className="text-amber-700">Rs. {order.total}</span>
                                </div>
                            </div>
                        </div>

                        {/* Delivery Address Card */}
                        <div className="bg-white rounded-xl shadow-lg p-5">
                            <h2 className="text-xl font-semibold text-gray-800 mb-3">Delivery Address</h2>
                            
                            <div className="space-y-1">
                                <p className="font-medium">{order.address.name}</p>
                                <p className="text-gray-700 text-sm">{order.address.address}</p>
                                <p className="text-gray-700 text-sm">{order.address.city} - {order.address.postalCode}</p>
                                <p className="text-gray-700 text-sm">Phone: {order.address.phone}</p>
                            </div>
                        </div>

                        {/* Order Items Card */}
                        <div className="bg-white rounded-xl shadow-lg p-5">
                            <h2 className="text-xl font-semibold text-gray-800 mb-3">Order Items</h2>
                            
                            <div className="space-y-3">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-3">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                                <span className="font-bold text-amber-800 text-sm">{item.quantity}x</span>
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-gray-800 text-sm">{item.name}</h3>
                                                <p className="text-xs text-gray-500">Rs. {item.price} each</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-800">Rs. {item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Actions & Info */}
                    <div className="lg:col-span-1 space-y-5">
                        {/* Next Steps Card */}
                        <div className="bg-white rounded-xl shadow-lg p-5">
                            <h2 className="text-lg font-semibold text-gray-800 mb-3">What's Next?</h2>
                            
                            <div className="space-y-2">
                                <div className="flex items-start">
                                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                        <span className="text-blue-600 font-bold text-xs">1</span>
                                    </div>
                                    <p className="text-gray-700 text-sm">We've received your order and are preparing it.</p>
                                </div>
                                
                                <div className="flex items-start">
                                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                        <span className="text-blue-600 font-bold text-xs">2</span>
                                    </div>
                                    <p className="text-gray-700 text-sm">You'll receive a call from our delivery partner.</p>
                                </div>
                                
                                <div className="flex items-start">
                                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                        <span className="text-blue-600 font-bold text-xs">3</span>
                                    </div>
                                    <p className="text-gray-700 text-sm">Enjoy your meal! Rate your experience.</p>
                                </div>
                            </div>
                        </div>

                        {/* Support Card */}
                        <div className="bg-amber-50 rounded-xl shadow-lg p-5 border border-amber-200">
                            <h2 className="text-lg font-semibold text-amber-800 mb-3">Need Help?</h2>
                            
                            <div className="space-y-2">
                                <p className="text-amber-700 text-sm">
                                    For any queries, contact our customer support:
                                </p>
                                <div className="bg-white p-2 rounded-lg">
                                    <p className="font-semibold text-amber-800 text-sm">📞 1800-123-4567</p>
                                    <p className="text-xs text-amber-600">Available 24/7</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-2">
                            <button
                                onClick={() => navigate('/journey')}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white py-2.5 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition-all text-sm"
                            >
                                <FaHome className="text-xs" /> Continue Shopping
                            </button>
                            
                            <button
                                onClick={() => navigate('/order-history')}
                                className="w-full flex items-center justify-center gap-2 bg-white border border-amber-500 text-amber-700 py-2.5 rounded-lg font-semibold hover:bg-amber-50 transition-all text-sm"
                            >
                                <FaHistory className="text-xs" /> View Order History
                            </button>
                            
                            <button
                                onClick={handlePrint}
                                className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-all text-sm"
                            >
                                <FaPrint className="text-xs" /> Print Receipt
                            </button>
                        </div>
                    </div>
                </div>

                {/* Thank You Note */}
                <div className="mt-8 text-center">
                    <p className="text-gray-600 text-sm">
                        Thank you for choosing our restaurant. We hope you enjoy your meal! 🍕
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;