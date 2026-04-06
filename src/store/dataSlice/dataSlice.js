import { createSlice } from "@reduxjs/toolkit";
import { dataAPI } from "./dataAPI";

const dataSlice = createSlice({
    name: "data",
    initialState: [],
    reducers: {
        setData: (state, action) => {
            return action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(dataAPI.fulfilled, (state, action) => {
            return action.payload;
        })
            .addCase(dataAPI.rejected, (state, action) => {
                return [];
            });
    }
});
export const dataSelector = (state) => state.data;
export const dataReducer = dataSlice.reducer;
export const { setData } = dataSlice.actions;