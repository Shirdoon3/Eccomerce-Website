// //cart
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     products: [],
//     total: 0,
// }

// const cartSlice = createSlice({
//     name: "cart",
//     initialState,
//     reducers: {
//         addToCart: (state, action) => {
//             state.products.push(action.payload);
//             state.total += action.payload.price;
//         },
//     },
// });

// export const { addToCart } = cartSlice.actions;

// export default cartSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    total: 0,
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = state.products.find(p => p.id === action.payload.id);

            if (item) {
                item.quantity += 1;
            } else {
                state.products.push({ ...action.payload, quantity: 1 });
            }

            state.total += action.payload.price;
        },

        removeFromCart: (state, action) => {
            const item = state.products.find(p => p.id === action.payload);

            if (item) {
                state.total -= item.price * item.quantity;
            }

            state.products = state.products.filter(
                (p) => p.id !== action.payload
            );
        },

          clearCart: (state) => {
      state.products = [];
      state.total = 0;
    },
    },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

