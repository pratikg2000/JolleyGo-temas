import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  selectedOutlet: {
    id: null,
    name: null,
  },
  userDetails: null,
  taskList: [],
  token: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  // : {
  //   selectedOutlet: {
  //     id: null,
  //     name: null,
  //   },
  //   userDetails: null,
  //   taskList: [],
  // },
  reducers: {
    addUserDetails(state, action) {
      state.userDetails = action.payload;
    },

    addToken(state, action) {
      state.token = action.payload;
      AsyncStorage.setItem("userToken", action.payload);
    },
    removeToken(state) {
      state.token = null;
      AsyncStorage.removeItem("userToken");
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
    setSelectedOutlet(state, action) {
      state.selectedOutlet = action.payload;
    },
    setTaskList(state, action) {
      state.taskList = action.payload;
    },
    resetState(state) {
      return initialState;
    },
    logout: (state) => {
      state.userDetails = null;
      state.selectedOutlet = { id: null, name: null };
      state.token = null;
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
  setSelectedOutlet,
  setTaskList,
  resetState,
  removeToken,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
