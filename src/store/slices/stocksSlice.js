import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stocks: [],
  selectedStock: null,
  predictions: {},
  loading: false,
  error: null,
};

const stocksSlice = createSlice({
  name: 'stocks',
  initialState,
  reducers: {
    setStocks: (state, action) => {
      state.stocks = action.payload;
    },
    setSelectedStock: (state, action) => {
      state.selectedStock = action.payload;
    },
    setPredictions: (state, action) => {
      const { symbol, prediction } = action.payload;
      state.predictions[symbol] = prediction;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setStocks, setSelectedStock, setPredictions, setLoading, setError } = stocksSlice.actions;
export default stocksSlice.reducer;
