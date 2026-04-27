import { createSlice } from '@reduxjs/toolkit';
import disruptionsData from '../data/disruptions.json';

const disruptionsSlice = createSlice({
  name: 'disruptions',
  initialState: disruptionsData,
  reducers: {
    addDisruption: (state, action) => {
      state.push(action.payload);
    },
    removeDisruption: (state, action) => {
      return state.filter(d => d.id !== action.payload.id);
    },
    updateDisruption: (state, action) => {
      const index = state.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload };
      }
    },
  },
});

export const { addDisruption, removeDisruption, updateDisruption } = disruptionsSlice.actions;
export default disruptionsSlice.reducer;