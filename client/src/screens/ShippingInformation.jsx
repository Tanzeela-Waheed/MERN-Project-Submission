import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAddress } from '../redux/actions/orderAction';
import { Link as ReactLink, useNavigate } from 'react-router-dom';

const ShippingInformation = () => {
	const fullState = useSelector((state) => state);
	
	let shipping = 499.99;
	let cartItems = [];
	
	if (fullState.cart && fullState.cart.shipping !== undefined) {
		shipping = fullState.cart.shipping;
		cartItems = fullState.cart.items || [];
	} else if (fullState.cartSlice && fullState.cartSlice.shipping !== undefined) {
		shipping = fullState.cartSlice.shipping;
		cartItems = fullState.cartSlice.items || [];
	} else if (fullState.cartReducer && fullState.cartReducer.shipping !== undefined) {
		shipping = fullState.cartReducer.shipping;
		cartItems = fullState.cartReducer.items || [];
	}
	
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const [formData, setFormData] = useState({
		name: 'Tanzeela',
		phone: '03004802356'
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		
		if (!formData.name || !formData.phone) {
			alert('Please fill all required fields marked with *');
			return;
		}

		const addressData = {
			name: formData.name,
			phone: formData.phone,
			address: 'Will be provided later',
			city: 'Lahore',
			country: 'Pakistan'
		};
		
		dispatch(setAddress(addressData));
		
		const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
		const total = subtotal + parseFloat(shipping);
		
		// ✅ DEBUG: Check karo ki sahi values aa rahi hain
		console.log('=== ORDER DETAILS ===');
		console.log('Items:', cartItems);
		console.log('Subtotal:', subtotal);
		console.log('Shipping:', shipping);
		console.log('Total:', total);
		console.log('===================');
		
		navigate('/order-confirmation', {
			state: {
				order: {
					items: cartItems,
					address: addressData,
					shippingCost: shipping,
					subtotal: subtotal,
					total: total,
					orderDate: new Date().toISOString(),
					orderId: `ORD${Date.now()}`,
					estimatedDelivery: '30-45 minutes',
					status: 'confirmed',
					paymentMethod: 'Cash on Delivery' // ✅ Fixed: Remove brackets
				}
			}
		});
	};

	const displayCartItems = cartItems.length > 0 ? cartItems : [
		{ id: 1, name: 'Sample Item', price: 100, quantity: 1 }
	];
	const displayShipping = shipping || 499.99;
	
	// ✅ Calculate display total
	const displayTotal = displayCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + parseFloat(displayShipping);

	return (
		<form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
			{/* Personal Information - RESPONSIVE */}
			<div className="grid grid-cols-1 gap-3 sm:gap-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
						Full Name *
					</label>
					<input
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						placeholder="Enter your full name"
						className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
						required
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
						Phone Number *
					</label>
					<input
						type="tel"
						name="phone"
						value={formData.phone}
						onChange={handleChange}
						placeholder="Enter phone number"
						className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
						required
					/>
				</div>
			</div>

			{/* Note for user - RESPONSIVE */}
			<div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
				<p className="text-blue-700 text-xs sm:text-sm">
					ℹ️ <strong className="text-xs sm:text-sm">Note:</strong> Only name and phone are required. 
					Delivery details will be confirmed via phone call.
				</p>
			</div>

			{/* Order Preview - RESPONSIVE */}
			{displayCartItems.length > 0 && (
				<div className="p-3 sm:p-4 bg-amber-50 rounded-lg border border-amber-200">
					<h3 className="font-semibold text-amber-800 text-sm sm:text-base mb-1 sm:mb-2">Order Preview</h3>
					<p className="text-amber-700 text-xs sm:text-sm">
						{displayCartItems.length} item(s) • Total: Rs. {displayTotal}
					</p>
					<p className="text-amber-600 text-xs mt-1">
						Click "Place Order" to confirm your order
					</p>
				</div>
			)}

			{/* Buttons - RESPONSIVE */}
			<div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 pt-4 sm:pt-6 border-t border-gray-200">
				<button 
					type="button"
					className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-cyan-500 text-cyan-600 rounded-lg hover:bg-cyan-50 transition-colors font-medium text-sm sm:text-base"
				>
					<ReactLink to='/cart' className="w-full block text-center">
						← Back to Cart
					</ReactLink>
				</button>
				
				<button
					type="submit"
					disabled={displayCartItems.length === 0}
					className={`w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-bold shadow-md hover:shadow-lg transition-all text-sm sm:text-base ${
						displayCartItems.length === 0 
							? 'bg-gray-300 cursor-not-allowed' 
							: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
					}`}
					style={{
						opacity: displayCartItems.length === 0 ? 0.6 : 1
					}}
				>
					🚚 Place Order (Cash on Delivery / Online Payment) {/* ✅ CHANGED */}
				</button>
			</div>
		</form>
	);
};

export default ShippingInformation;