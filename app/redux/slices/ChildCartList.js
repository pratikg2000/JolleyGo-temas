import {createSlice} from '@reduxjs/toolkit';

export const ChildCartList = createSlice({
  name: 'childList',
  initialState: [],
  reducers: {
    addChildListData(state, action) {
      console.log(action.payload);
      let myIndex = -1;
      state.map((item, index) => {
        if (item.ID === action.payload.ID) {
          myIndex = index;
        }
      });

      if (myIndex === -1) {
        state.push(action.payload);
      }else{
        return (state = state.filter(item => {
          return item.ID != action.payload.ID;
        }));
      }
    },
    removeListItems(state, action) {
      console.log('first', action.payload);
     return (state = state.filter(item => {
       return item.ID != action.payload;
     }));
    },
  },
});
export const {addChildListData, removeListItems} = ChildCartList.actions;

export default ChildCartList.reducer;
