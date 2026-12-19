import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../app/apiClient';
import { addToast } from '../ui/uiSlice';

export const fetchEnquiries = createAsyncThunk(
  'enquiries/fetch',
  async ({ status = 'all', search = '', page = 1 } = {}, { rejectWithValue }) => {
    try {
      const qs = new URLSearchParams({
        status,
        search,
        page: String(page),
        limit: '20',
      });
      const res = await apiRequest(`/admin/enquiries?${qs.toString()}`);
      return { items: res.data, meta: res.meta };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateEnquiry = createAsyncThunk(
  'enquiries/update',
  async ({ id, payload }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: 'Enquiry updated.' }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const deleteEnquiry = createAsyncThunk(
  'enquiries/delete',
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await apiRequest(`/admin/enquiries/${id}`, { method: 'DELETE' });
      dispatch(addToast({ type: 'success', message: 'Enquiry deleted.' }));
      return id;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

const enquiriesSlice = createSlice({
  name: 'enquiries',
  initialState: {
    items: [],
    meta: { total: 0, page: 1, limit: 20, totalPages: 1 },
    loading: false,
    saving: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnquiries.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEnquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.meta = action.payload.meta;
      })
      .addCase(fetchEnquiries.rejected, (state) => {
        state.loading = false;
      })
      .addCase(updateEnquiry.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateEnquiry.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateEnquiry.rejected, (state) => {
        state.saving = false;
      })
      .addCase(deleteEnquiry.fulfilled, (state, action) => {
        state.items = state.items.filter((e) => e.id !== action.payload);
      });
  },
});

export default enquiriesSlice.reducer;
