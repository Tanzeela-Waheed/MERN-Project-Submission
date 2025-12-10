import { useDispatch, useSelector } from "react-redux";
// import { fetchUserOrders } from "../redux/actions/authActions";
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";


const YourOrdersScreen = () => {
  const dispatch = useDispatch();
  const { loading, error, orders, userInfo } = useSelector((state) => state.auth);
  const location = useLocation();

  useEffect(() => {
    if (userInfo) {
      dispatch(fetchUserOrders());
    }
  }, [dispatch, userInfo]);

  return userInfo ? (
    <>
      {loading ? (
        <div className="flex flex-col items-center justify-center mt-5 min-h-screen">
          <div className="flex flex-row gap-4">
            <div className="mt-20 border-2 border-cyan-500 border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          <div className="flex items-center">
            <span className="text-red-500 mr-2">⚠️</span>
            <span className="font-bold mr-2">We are sorry!</span>
            <span>{error}</span>
          </div>
        </div>
      ) : (
        orders && (
          <div className="min-h-screen p-4">
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full bg-white">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Id</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid Total</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Print Receipt</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order._id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(order.createdAt).toDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{order.totalPrice} Rs</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {order.orderItems.map((item) => (
                          <div key={item._id} className="mb-4">
                            <div className="flex items-center space-x-3">
                              <img
                                className="w-12 h-12 object-cover rounded"
                                src={item.image}
                                alt={item.name}
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/250';
                                }}
                              />
                              <div>
                                <p className="font-medium">
                                  {item.qty} x {item.name} ({item.price} Rs each)
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                          Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}
    </>
  ) : (
    <Navigate to='/login' replace={true} state={{ from: location }} />
  );
};

export default YourOrdersScreen;