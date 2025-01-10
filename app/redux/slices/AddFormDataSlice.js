import { createSlice } from '@reduxjs/toolkit';

export const AddFormDataSlice = createSlice({
    name: 'formData',
    initialState: {},
    reducers: {
        setFormData(state, action) {
            state.formData = action.payload;
        },
        setFormImages(state, action) {
            state.Images = action.payload;
        },
        setFormVedios(state, action) {
            state.Vedio = action.payload;
        },
        setOptionals(state, action) {
            state.optionals = action.payload;
        },
        setCurrentPage(state, action) {
            state.currentPage = action.payload;
        },
    },
});
export const { setFormData, removeFormData, setFormImages, setOptionals, setFormVedios, setCurrentPage } = AddFormDataSlice.actions;

export default AddFormDataSlice.reducer;
