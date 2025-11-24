import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  total: 0,
  selectedProduct: null
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.products.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.products.push({
          ...action.payload,
          quantity: 1,
        });
      }

      state.total += action.payload.price;
    },

   

    // ⭐ KAN AYAAN KU DHAAWAA!
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
  },
});

export const { addToCart, setSelectedProduct } = productSlice.actions;
export default productSlice.reducer;
