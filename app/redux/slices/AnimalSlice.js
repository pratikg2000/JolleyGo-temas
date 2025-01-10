import { createSlice } from '@reduxjs/toolkit';

export const AnimalSlice = createSlice({
  name: 'anidata',
  initialState: {},
  reducers: {
    addAniDetails(state, action) {
      state.data = action.payload;
    },

    removeAniDetails(state, action) {
      state.data = action.payload;
    },
  },
});
export const { addAniDetails, removeAniDetails } = AnimalSlice.actions;

export default AnimalSlice.reducer;
