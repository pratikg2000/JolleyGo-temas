import {createSlice} from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',
  initialState: {},
  reducers: {
    addUserDetails(state, action) {
      state.userDetails = action.payload;
    },

    addToken(state, action) {
      state.token = action.payload;
    },

    removeUserDetails(state, action) {
      state.userDetails = action.payload;
    },
    addNotificationCount(state, action) {
      state.count = action.payload;
    },
    notificationType(state, action) {
      state.notificationType = action.payload;
    },
    addLocation(state, action) {
      state.location = action.payload;
    },
    setReferCode(state, action) {
      state.referCode = action.payload;
    },
    setAnimalShareID(state, action) {
      state.animalId = action.payload;
    },
    versionCheck(state, action) {
      state.version = action.payload;
    },
    setLocationR(state, action) {
      state.locate = action.payload;
    },
    setInitUserCheck(state, action) {
      state.userCheck = action.payload;
    },

    addMenuItems(state, action) {
      state.menuItems = action.payload;
    },
    getMenuItems(state, action) {
      state.menuItems = action.payload;
    },
  },
});
export const {
  addMenuItems,
  getMenuItems,
  setLocationR,
  addLocation,
  addUserDetails,
  removeUserDetails,
  addToken,
  addNotificationCount,
  notificationType,
  setReferCode,
  setAnimalShareID,
  versionCheck,
  setInitUserCheck,
} = authSlice.actions;

export default authSlice.reducer;
