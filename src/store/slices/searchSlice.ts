import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CategoryState = {
  search: string;
};

const initialState: CategoryState = {
  search: '',
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearch: (state, { payload }: PayloadAction<string>) => {
      state.search = payload;
    },
  },
});

export const { setSearch } = searchSlice.actions;
