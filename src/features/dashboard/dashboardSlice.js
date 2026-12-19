import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../app/apiClient';
import { addToast } from '../ui/uiSlice';

export const fetchDashboardOverview = createAsyncThunk(
  'dashboard/fetchOverview',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/dashboard');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const publishSiteChanges = createAsyncThunk(
  'dashboard/publish',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/publish', { method: 'POST' });
      dispatch(
        addToast({
          type: 'success',
          message: res.message || 'All website updates published live!',
        })
      );
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    overview: null,
    loading: false,
    publishing: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardOverview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.overview = action.payload;
      })
      .addCase(fetchDashboardOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(publishSiteChanges.pending, (state) => {
        state.publishing = true;
      })
      .addCase(publishSiteChanges.fulfilled, (state, action) => {
        state.publishing = false;
        if (state.overview?.kpis && action.payload?.lastPublishedAt) {
          state.overview.kpis.lastPublishedAt = action.payload.lastPublishedAt;
        }
      })
      .addCase(publishSiteChanges.rejected, (state) => {
        state.publishing = false;
      });
  },
});

export default dashboardSlice.reducer;
