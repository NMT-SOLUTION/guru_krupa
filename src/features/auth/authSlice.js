import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest, setAccessToken } from '../../app/apiClient';

export const bootstrapSession = createAsyncThunk(
  'auth/bootstrapSession',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/auth/refresh', {
        method: 'POST',
        auth: false,
        retryOn401: false,
      });
      setAccessToken(res.data.accessToken);
      return res.data;
    } catch {
      setAccessToken(null);
      return rejectWithValue(null);
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: credentials,
        auth: false,
        retryOn401: false,
      });
      setAccessToken(res.data.accessToken);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    await apiRequest('/auth/logout', { method: 'POST', retryOn401: false });
  } catch {
    // Clear local session regardless
  } finally {
    setAccessToken(null);
  }
});

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/auth/change-password', {
        method: 'POST',
        body: payload,
      });
      setAccessToken(null);
      return res.message;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    bootstrapped: false,
    loading: false,
    error: null,
  },
  reducers: {
    forceLogout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.bootstrapped = true;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapSession.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.bootstrapped = true;
      })
      .addCase(bootstrapSession.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.bootstrapped = true;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.bootstrapped = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Invalid email or password.';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { forceLogout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
