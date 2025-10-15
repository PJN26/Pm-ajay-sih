import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchAgencies = createAsyncThunk(
  'agencies/fetchAll',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/agencies', { params: filters });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const initialState = {
  agencies: [],
  pagination: null,
  loading: false,
  error: null,
};

const agencySlice = createSlice({
  name: 'agencies',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAgencies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAgencies.fulfilled, (state, action) => {
        state.loading = false;
        state.agencies = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAgencies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch agencies';
      });
  },
});

export default agencySlice.reducer;
