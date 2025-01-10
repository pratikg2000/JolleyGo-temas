import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../slices/authSlice';

import { combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer } from 'redux-persist';
import LangSlice from '../slices/LangSlice';
import AnimalSlice from '../slices/AnimalSlice';
import AddFormDataSlice from '../slices/AddFormDataSlice';
import  utilSlice  from '../slices/UtilSlice';
import ChildCartList from '../slices/ChildCartList';
import bottomNav from '../slices/bottomNav';

const rootReducer = combineReducers({
  childList: ChildCartList,
  auth: authSlice,
  nav: bottomNav,
  util: utilSlice,
  lang: LangSlice,
  anidata: AnimalSlice,
  formData: AddFormDataSlice,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});
export default store;
