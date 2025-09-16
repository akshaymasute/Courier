import { configureStore } from '@reduxjs/toolkit'
import couriersReducer from '../compoents/couriersSlice'

export const store = configureStore({
  reducer: {
     couriers: couriersReducer,
  },
})