import { createSlice } from '@reduxjs/toolkit'

export const couriersSlice = createSlice({
  name: 'couriers',
  initialState: [
    {
      id: 1,
      logo: "src/assets/aircargo.png",
      name: "Air Cargo X",
      type: "Air",
      region: "International",
      status: "INACTIVE",
      date: "12 Sep 2025",
    },
    {
      id: 2,
      logo: "https://cdn.shippypro.com/assets/images/carriers/amazonshipping.png",
      name: "Amazon COD Surface 500gm",
      type: "Surface",
      region: "Domestic",
      status: "ACTIVE",
      date: "15 Sep 2025",
    },
    {
      id: 3,
      logo: "https://cdn.shippypro.com/assets/images/carriers/amazonshipping.png",
      name: "Amazon Prepaid Surface 500g",
      type: "Surface",
      region: "Domestic",
      status: "INACTIVE",
      date: "15 Sep 2025",
    }  
  ],
  reducers: {
    toggleStatus: (state, action) => {
    const courierTable = state.find(courierTable => courierTable.id === action.payload);
    if (courierTable) {
      courierTable.status = courierTable.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    }
    }
  },
})

export const { toggleStatus } = couriersSlice.actions;

export default couriersSlice.reducer;


