import { createSlice } from "@reduxjs/toolkit";
import { calculateSubtotal, updateLocalStorage } from "../../functions/cartFunction";

export const initialState = {
  loading: false,
  error: null,
  cartItems: JSON.parse(localStorage.getItem("cartItems")) ?? [],
  shipping: JSON.parse(localStorage.getItem("shipping")) ?? Number(299.99),
  subtotal: localStorage.getItem("cartItems")
    ? calculateSubtotal(JSON.parse(localStorage.getItem("cartItems")))
    : 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setLoading: (state) => {
      state.loading = true;
    },
    setError: (state, { payload }) => {
      state.error = payload;
      state.loading = false;
    },

    cartItemAdd: (state, { payload }) => {
      const existingItem = state.cartItems.find((item) => item.id === payload.id);

      if (existingItem) {
        // Quantity fix: Add qty instead of replacing
        state.cartItems = state.cartItems.map((item) =>
          item.id === existingItem.id
            ? { ...item, qty: item.qty + Number(payload.qty) }
            : item
        );
      } else {
        state.cartItems = [...state.cartItems, payload];
      }

      state.loading = false;
      state.error = null;
      updateLocalStorage(state.cartItems);
      state.subtotal = Number(calculateSubtotal(state.cartItems));
    },

    cartItemRemoval: (state, { payload }) => {
      const existItem = state.cartItems.find((item) => item.id === payload);
      if (existItem?.qty > 1) {
        // Reduce quantity by 1
        state.cartItems = state.cartItems.map((item) =>
          item.id === payload ? { ...item, qty: item.qty - 1 } : item
        );
      } else {
        // Remove completely
        state.cartItems = state.cartItems.filter((item) => item.id !== payload);
      }

      updateLocalStorage(state.cartItems);
      state.subtotal = Number(calculateSubtotal(state.cartItems));
      state.loading = false;
      state.error = null;
    },

    setShippingCosts: (state, { payload }) => {
      state.shipping = payload;
      localStorage.setItem("shipping", payload);
    },

    clearCart: (state) => {
      localStorage.removeItem("cartItems");
      localStorage.removeItem("shipping");
      localStorage.removeItem("subTotal");
      state.cartItems = [];
      state.shipping = Number(299.99);
      state.subtotal = 0;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setError, setLoading, cartItemAdd, cartItemRemoval, setShippingCosts, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
export const cartSelector = (state) => state.cart;
