import { createSlice } from '@reduxjs/toolkit';
import shipmentsData from '../data/shipments.json';

const shipmentsSlice = createSlice({
  name: 'shipments',
  initialState: shipmentsData,
  reducers: {
    updateShipment: (state, action) => {
      const index = state.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload };
      }
    },
    moveShipment: (state, action) => {
      const { id, lat, lng } = action.payload;
      const shipment = state.find(s => s.id === id);
      if (shipment) {
        shipment.currentLat = lat;
        shipment.currentLng = lng;
      }
    },
  },
});

export const { updateShipment, moveShipment } = shipmentsSlice.actions;
export default shipmentsSlice.reducer;