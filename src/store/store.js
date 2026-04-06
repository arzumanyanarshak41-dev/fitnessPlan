import { configureStore } from "@reduxjs/toolkit";
import { dataReducer } from "./dataSlice/dataSlice.js";
import { purchasedReducer } from "./purchasedSlice/purchasedSlice.js";
export const store = configureStore({
  reducer: {
    data: dataReducer,
    purchased: purchasedReducer,
  },
});
