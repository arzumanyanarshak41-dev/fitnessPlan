import { createSlice } from "@reduxjs/toolkit";

export const purchasedSlice = createSlice({
    name: "purchased",
    initialState: false,
    reducers: {
        setPurchased: (state, action) => {
            return action.payload;
        }
    },
});
export const purchasedSelector = (state) => state.purchased;
export const purchasedReducer = purchasedSlice.reducer;
export const { setPurchased } = purchasedSlice.actions;