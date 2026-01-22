import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../axiosConfig";

export const addToCartAsync = createAsyncThunk(
  "cart/addToCartAsync",
  async ({ productId, qty }) => {
    const { data: product } = await axios.get(`/api/products/${productId}`);
    return {
      productId: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      countInStock: product.countInStock,
      qty,
    };
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: (() => {
      const stored = localStorage.getItem("cartItems");
      return stored ? JSON.parse(stored) : [];
    })(),
  },
  reducers: {
    updateQty: (state, action) => {
      const { productId, qty } = action.payload;
      const item = state.cartItems.find(
        (i) => i.productId === productId
      );

      if (item) {
        item.qty = qty;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.productId !== action.payload
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
  },

  extraReducers: (builder) => {
    builder.addCase(addToCartAsync.fulfilled, (state, action) => {
      const exist = state.cartItems.find(
        (item) => item.productId === action.payload.productId
      );

      if (exist) {
        exist.qty = Math.min(
          exist.qty + action.payload.qty,
          exist.countInStock
        );
      } else {
        state.cartItems.push(action.payload);
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    });
  },
});

export const { updateQty, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
