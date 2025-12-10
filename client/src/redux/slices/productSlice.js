import { createSlice } from "@reduxjs/toolkit";

// Yeh initial state hai — yahan pe hum data store karte hain
const initialState = {
  products: [],
  product: null,
  loading: false,
  error: "",
};

// Yeh humara main slice hai — ye reducer aur actions dono banata hai
const productSlice = createSlice({
  name: "productSlice", // ✅ same name jise hum selector me use karenge
  initialState,
  reducers: {
    setLoading: (state) => {
      state.loading = true;
    },
    setProducts: (state, { payload }) => {
      state.loading = false;
      state.products = payload;
    },
    setProduct: (state, { payload }) => {
      state.loading = false;
      state.product = payload;
    },
    setError: (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    },
  },
});

// Yeh sab export karte hain taake hum components me use kar saken
export const { setLoading, setProducts, setProduct, setError } = productSlice.actions;

// Yeh main reducer export hota hai (store.js me use hota hai)
export default productSlice.reducer;

