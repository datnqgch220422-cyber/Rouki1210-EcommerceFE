import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    toastMsg: null,
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
      state.toastMsg = `${product.name} added to cart`;
    },
    updateQty(state, action) {
      const { id, delta } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.qty = Math.max(1, item.qty + delta);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearToast(state) {
      state.toastMsg = null;
    },
  },
});

export const { addToCart, updateQty, removeItem, clearToast } = cartSlice.actions;
export default cartSlice.reducer;
