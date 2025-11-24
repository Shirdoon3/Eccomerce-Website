import { configureStore } from '@reduxjs/toolkit';
import modelReducer from './featurs/modelSlice.js'
import productReducer from './featurs/productSlice.js'
import cartReducer from './featurs/cartSlice.js'
import searchReducer from './featurs/searchSlice.js'



export const store = configureStore({
    reducer: {
      model: modelReducer,
      products: productReducer,
      cart: cartReducer,
      search: searchReducer,
    },
});

