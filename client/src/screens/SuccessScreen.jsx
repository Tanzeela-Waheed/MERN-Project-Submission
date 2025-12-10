import { BsBoxSeamFill } from 'react-icons/bs';
import { Link as ReactLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { resetCart } from '../redux/actions/cartActions';

const SuccessScreen = () => {
    const dispatch = useDispatch();

	useEffect(() => {
		dispatch(resetCart());
	}, [dispatch]);

	return (
		<div className="min-h-screen flex flex-col items-center justify-center">
			<p className="text-base md:text-xl lg:text-4xl font-medium mb-4 text-center">
				Thank you for your order.
			</p>
			<div className="my-2">
				<BsBoxSeamFill size='50px' className="mt-2" />
			</div>
			<p className="text-gray-600 mb-4 text-center">
				You can see your order in the order history.
			</p>
			<button className="mt-2 px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors">
				<ReactLink to='/order-history' className="block">
					Check your order history
				</ReactLink>
			</button>
		</div>
	);
}

export default SuccessScreen;