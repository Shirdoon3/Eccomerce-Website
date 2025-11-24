import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isOpen: false,
}

const modelSlice = createSlice({
  name: 'model',
  initialState,
  reducers: {
    handleModal:(state) => {
      state.isOpen = !state.isOpen
    }
  },
})

export const { handleModal } = modelSlice.actions
export default modelSlice.reducer