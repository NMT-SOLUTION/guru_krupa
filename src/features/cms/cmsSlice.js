import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../app/apiClient';
import { addToast } from '../ui/uiSlice';

// Singleton CMS sections: branding, about, contact
export const fetchSingletonSection = createAsyncThunk(
  'cms/fetchSingleton',
  async (section, { rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${section}`);
      return { section, data: res.data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const saveSingletonSection = createAsyncThunk(
  'cms/saveSingleton',
  async ({ section, payload }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${section}`, {
        method: 'PUT',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message || 'Saved.' }));
      return { section, data: res.data };
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

// DRY CRUD thunks for collection CMS modules: services, team, gallery, clients
export const fetchCollection = createAsyncThunk(
  'cms/fetchCollection',
  async (resource, { rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${resource}`);
      return { resource, items: res.data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createCollectionItem = createAsyncThunk(
  'cms/createCollectionItem',
  async ({ resource, payload }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${resource}`, {
        method: 'POST',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message || 'Created.' }));
      return { resource, item: res.data };
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const updateCollectionItem = createAsyncThunk(
  'cms/updateCollectionItem',
  async ({ resource, id, payload }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${resource}/${id}`, {
        method: 'PUT',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message || 'Updated.' }));
      return { resource, item: res.data };
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const deleteCollectionItem = createAsyncThunk(
  'cms/deleteCollectionItem',
  async ({ resource, id }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${resource}/${id}`, {
        method: 'DELETE',
      });
      dispatch(addToast({ type: 'success', message: res.message || 'Deleted.' }));
      return { resource, id };
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const reorderCollection = createAsyncThunk(
  'cms/reorderCollection',
  async ({ resource, ids }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/${resource}/reorder`, {
        method: 'PUT',
        body: { ids },
      });
      dispatch(addToast({ type: 'success', message: res.message || 'Order saved.' }));
      return { resource, items: res.data };
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

const cmsSlice = createSlice({
  name: 'cms',
  initialState: {
    branding: null,
    about: null,
    contact: null,
    services: [],
    team: [],
    gallery: [],
    clients: [],
    loading: false,
    saving: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingletonSection.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSingletonSection.fulfilled, (state, action) => {
        state.loading = false;
        state[action.payload.section] = action.payload.data;
      })
      .addCase(fetchSingletonSection.rejected, (state) => {
        state.loading = false;
      })
      .addCase(saveSingletonSection.pending, (state) => {
        state.saving = true;
      })
      .addCase(saveSingletonSection.fulfilled, (state, action) => {
        state.saving = false;
        state[action.payload.section] = action.payload.data;
      })
      .addCase(saveSingletonSection.rejected, (state) => {
        state.saving = false;
      })
      .addCase(fetchCollection.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCollection.fulfilled, (state, action) => {
        state.loading = false;
        state[action.payload.resource] = action.payload.items;
      })
      .addCase(fetchCollection.rejected, (state) => {
        state.loading = false;
      })
      .addCase(createCollectionItem.pending, (state) => {
        state.saving = true;
      })
      .addCase(createCollectionItem.fulfilled, (state, action) => {
        state.saving = false;
        state[action.payload.resource].push(action.payload.item);
      })
      .addCase(createCollectionItem.rejected, (state) => {
        state.saving = false;
      })
      .addCase(updateCollectionItem.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateCollectionItem.fulfilled, (state, action) => {
        state.saving = false;
        const list = state[action.payload.resource];
        const idx = list.findIndex((i) => i.id === action.payload.item.id);
        if (idx !== -1) list[idx] = action.payload.item;
      })
      .addCase(updateCollectionItem.rejected, (state) => {
        state.saving = false;
      })
      .addCase(deleteCollectionItem.fulfilled, (state, action) => {
        state[action.payload.resource] = state[action.payload.resource].filter(
          (i) => i.id !== action.payload.id
        );
      })
      .addCase(reorderCollection.fulfilled, (state, action) => {
        state[action.payload.resource] = action.payload.items;
      });
  },
});

export default cmsSlice.reducer;
