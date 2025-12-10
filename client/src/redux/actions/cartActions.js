import axios from "axios";
import { setError, setLoading, setShippingCosts, cartItemAdd, cartItemRemoval, clearCart } from "../slices/cartSlice";
import apis from "../../config/apis";

export const addCartItem = (id, qty) => async (dispatch) => {
  dispatch(setLoading());
  try {
    const { data } = await axios.get(`${apis.foods}/${id}`);
    const itemToAdd = {
      id: data._id,
      name: data.name,
      image: data.images,
      price: data.price,
      stock: data.stock,
      brand: data.brand,
      qty: Number(qty), // important
    };
    dispatch(cartItemAdd(itemToAdd));
  } catch (error) {
    dispatch(
      setError(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      )
    );
  }
};

export const removeCartItem = (id) => async (dispatch) => {
  dispatch(setLoading());
  dispatch(cartItemRemoval(id));
};

export const setShipping = (value) => (dispatch) => {
  dispatch(setShippingCosts(value));
};

export const resetCart = () => (dispatch) => {
  dispatch(clearCart());
};
