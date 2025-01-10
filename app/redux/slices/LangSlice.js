import {createSlice} from '@reduxjs/toolkit';

export const LangSlice = createSlice({
  name: 'lang',
  initialState: {},
  reducers: {
    setLanguage(state, action) {
      state.language = action.payload;
    },
    setLanguageAdd(state, action) {
      state.language = action.payload;
    },
  },
});
export const {setLanguage, setLanguageAdd} = LangSlice.actions;

export default LangSlice.reducer;
