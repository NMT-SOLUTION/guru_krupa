import { configureStore } from '@reduxjs/toolkit';
import authReducer, { forceLogout } from '../features/auth/authSlice';
import cmsReducer from '../features/cms/cmsSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import enquiriesReducer from '../features/enquiries/enquiriesSlice';
import publicSiteReducer from '../features/publicSite/publicSiteSlice';
import securityReducer from '../features/security/securitySlice';
import uiReducer from '../features/ui/uiSlice';
import { setUnauthorizedHandler } from './apiClient';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    publicSite: publicSiteReducer,
    dashboard: dashboardReducer,
    cms: cmsReducer,
    enquiries: enquiriesReducer,
    security: securityReducer,
  },
});

setUnauthorizedHandler(() => {
  store.dispatch(forceLogout());
});
