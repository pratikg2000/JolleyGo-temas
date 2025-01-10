import {createSlice} from '@reduxjs/toolkit';

export const bottomNav = createSlice({
  name: 'nav',
  initialState: {},
  reducers: {
    addBottomNavList(state, action) {
      state.navBottom = action.payload;
    },

   
  },
});
export const {addBottomNavList} = bottomNav.actions;

export default bottomNav.reducer;
