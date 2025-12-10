import { BsBoxSeamFill } from "react-icons/bs";
import { Link as ReactLink } from 'react-router-dom';

const CancelScreen = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-base md:text-xl lg:text-4xl font-medium mb-4 text-center">
        You have canceled the payment process.
      </p>
      <div className="my-2">
        <BsBoxSeamFill size='50px' className="mt-2" />
      </div>
      <p className="text-gray-600 mb-4 text-center">
        But we have saved your cart, just in case.
      </p>
      <button className="mt-2 px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors">
        <ReactLink to='/cart' className="block">
          Go to your cart
        </ReactLink>
      </button>
    </div>
  );
};

export default CancelScreen;