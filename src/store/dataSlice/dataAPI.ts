import { createAsyncThunk } from "@reduxjs/toolkit";

export type Tariff = {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
};

export const dataAPI = createAsyncThunk<Tariff[]>("data/fetchData", async () => {
  const response = await fetch("https://t-core.fit-hub.pro/Test/GetTariffs");
  const data: Tariff[] = await response.json();
  return data;
});
