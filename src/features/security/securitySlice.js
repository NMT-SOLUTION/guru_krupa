import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../app/apiClient';
import { addToast } from '../ui/uiSlice';

export const fetchUsers = createAsyncThunk(
  'security/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/users');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createUser = createAsyncThunk(
  'security/createUser',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/users', {
        method: 'POST',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'security/updateUser',
  async ({ id, payload }, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/users/${id}`, {
        method: 'PATCH',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'security/deleteUser',
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/users/${id}`, { method: 'DELETE' });
      dispatch(addToast({ type: 'success', message: res.message }));
      return id;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const fetchAuditLogs = createAsyncThunk(
  'security/fetchAuditLogs',
  async ({ severity = 'all', action = '', page = 1 } = {}, { rejectWithValue }) => {
    try {
      const qs = new URLSearchParams({
        severity,
        action,
        page: String(page),
        limit: '25',
      });
      const res = await apiRequest(`/admin/security/audit-logs?${qs.toString()}`);
      return { items: res.data, meta: res.meta };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchBackups = createAsyncThunk(
  'security/fetchBackups',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/backups');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createBackup = createAsyncThunk(
  'security/createBackup',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/backups', { method: 'POST' });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const restoreBackup = createAsyncThunk(
  'security/restoreBackup',
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest(`/admin/backups/${id}/restore`, {
        method: 'POST',
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const runPrivacyExport = createAsyncThunk(
  'security/privacyExport',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/privacy/export', {
        method: 'POST',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const runPrivacyAnonymize = createAsyncThunk(
  'security/privacyAnonymize',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/privacy/anonymize', {
        method: 'POST',
        body: payload,
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

export const runRetentionPurge = createAsyncThunk(
  'security/retentionPurge',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiRequest('/admin/privacy/purge-expired', {
        method: 'POST',
      });
      dispatch(addToast({ type: 'success', message: res.message }));
      return res.data;
    } catch (err) {
      dispatch(addToast({ type: 'error', message: err.message }));
      return rejectWithValue(err.message);
    }
  }
);

const securitySlice = createSlice({
  name: 'security',
  initialState: {
    users: [],
    auditLogs: [],
    auditMeta: { total: 0, page: 1, totalPages: 1 },
    backups: [],
    privacyExportResult: null,
    loading: false,
    busy: false,
  },
  reducers: {
    clearPrivacyExport(state) {
      state.privacyExportResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.users.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.users[idx] = action.payload;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
      })
      .addCase(fetchAuditLogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.auditLogs = action.payload.items;
        state.auditMeta = action.payload.meta;
      })
      .addCase(fetchAuditLogs.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchBackups.fulfilled, (state, action) => {
        state.backups = action.payload;
      })
      .addCase(createBackup.pending, (state) => {
        state.busy = true;
      })
      .addCase(createBackup.fulfilled, (state, action) => {
        state.busy = false;
        state.backups.unshift(action.payload);
      })
      .addCase(createBackup.rejected, (state) => {
        state.busy = false;
      })
      .addCase(restoreBackup.pending, (state) => {
        state.busy = true;
      })
      .addCase(restoreBackup.fulfilled, (state, action) => {
        state.busy = false;
        const idx = state.backups.findIndex(
          (b) => b.id === action.payload.restoredId
        );
        if (idx !== -1) state.backups[idx].status = 'restored';
      })
      .addCase(restoreBackup.rejected, (state) => {
        state.busy = false;
      })
      .addCase(runPrivacyExport.fulfilled, (state, action) => {
        state.privacyExportResult = action.payload;
      });
  },
});

export const { clearPrivacyExport } = securitySlice.actions;
export default securitySlice.reducer;
