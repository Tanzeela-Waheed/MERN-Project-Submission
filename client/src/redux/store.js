import { configureStore, combineReducers } from '@reduxjs/toolkit';
import productSlice from './slices/productSlice';
import cartSlice from './slices/cartSlice';
import orderSlice from './slices/orderSlice';  

const rootReducer = combineReducers({
    productSlice,
    cartSlice: cartSlice,
    orderSlice: orderSlice,  
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;