import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CategoryState = {
  selectedCategory: string;
};

const initialState: CategoryState = {
  selectedCategory: 'all',
};

export const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    setSelectedCategory: (state, { payload }: PayloadAction<string>) => {
      state.selectedCategory = payload;
    },
  },
});

export const { setSelectedCategory } = categorySlice.actions;
