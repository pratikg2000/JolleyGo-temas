import { createSlice } from '@reduxjs/toolkit';


export const utilSlice = createSlice({
  name: 'util',
  initialState: {},
  reducers: {
   
    setRecordType(state, action) {
      state.recType = action.payload;
    },
  },
});
export const {setRecordType} = utilSlice.actions;

export default utilSlice.reducer;
