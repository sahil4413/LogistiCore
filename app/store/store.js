import { configureStore } from '@reduxjs/toolkit';
import shipmentsReducer from './shipmentsSlice';
import disruptionsReducer from './disruptionsSlice';

export const store = configureStore({
  reducer: {
    shipments: shipmentsReducer,
    disruptions: disruptionsReducer,
  },
});