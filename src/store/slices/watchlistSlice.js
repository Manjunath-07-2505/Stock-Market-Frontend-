import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  loading: false,
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      if (!state.items.find(item => item.symbol === action.payload.symbol)) {
        state.items.push(action.payload);
      }
    },
    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter(item => item.symbol !== action.payload);
    },
    setWatchlist: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, setWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
