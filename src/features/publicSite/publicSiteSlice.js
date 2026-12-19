import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../app/apiClient';
import {
  ABOUT,
  CLIENTS,
  COMPANY,
  GALLERY_ITEMS,
  SERVICES,
  TEAM_MEMBERS,
} from '../../data/siteData';

const DEFAULT_PUBLIC_SITE = {
  settings: {
    brandName: COMPANY.brandName,
    brandSub: COMPANY.brandSub,
    fullName: COMPANY.fullName,
    tagline: COMPANY.tagline,
    motto: COMPANY.motto,
    logoUrl: '/brand-logo.png',
    heroEyebrow: 'Logistics • Trading • Travels',
    heroTitleLine1: 'Connecting Markets.',
    heroTitleLine2: 'Creating Opportunities.',
    heroSubtitle: 'One company, multiple services. Unlimited opportunities.',
    heroImageUrl: '',
  },
  about: {
    eyebrow: ABOUT.eyebrow,
    headingLine1: ABOUT.headingLine1,
    headingLine2: ABOUT.headingLine2,
    description: ABOUT.description,
    mission: '',
    vision: '',
    promise: ABOUT.promise,
    imageUrl: '',
    imageAlt: ABOUT.imageAlt,
  },
  contact: {
    phone: COMPANY.phone,
    email: COMPANY.email,
    location: COMPANY.location,
    address: 'Pune, Maharashtra, India',
    mapEmbedUrl: '',
    socialLinks: COMPANY.socialLinks,
  },
  services: SERVICES.map((s, idx) => ({
    id: idx + 1,
    slug: s.id,
    title: s.title,
    description: '',
    icon: s.icon,
    imageUrl: '',
    imageAlt: s.alt,
    imagePosition: s.imagePosition || 'center center',
    sortOrder: idx + 1,
    isActive: true,
  })),
  team: TEAM_MEMBERS.map((t, idx) => ({
    id: idx + 1,
    name: t.name,
    role: t.role,
    qualification: '',
    bio: '',
    photoUrl: '',
    sortOrder: idx + 1,
    isActive: true,
  })),
  clients: CLIENTS.map((c, idx) => ({
    id: idx + 1,
    name: c.name,
    presetKey: c.id,
    logoUrl: '',
    websiteUrl: '',
    sortOrder: idx + 1,
    isActive: true,
  })),
  gallery: GALLERY_ITEMS.map((g, idx) => ({
    id: idx + 1,
    title: g.alt,
    altText: g.alt,
    category: 'Operations',
    imageUrl: `preset:${g.id}`,
    sortOrder: idx + 1,
    isActive: true,
  })),
};

export const fetchPublicSite = createAsyncThunk(
  'publicSite/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/public/site', { auth: false });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const submitPublicEnquiry = createAsyncThunk(
  'publicSite/submitEnquiry',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiRequest('/public/enquiries', {
        method: 'POST',
        body: payload,
        auth: false,
      });
      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const publicSiteSlice = createSlice({
  name: 'publicSite',
  initialState: {
    data: DEFAULT_PUBLIC_SITE,
    loadedFromApi: false,
    enquirySubmitting: false,
    enquiryError: null,
  },
  reducers: {
    clearEnquiryError(state) {
      state.enquiryError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicSite.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object' && action.payload.settings) {
          state.data = {
            ...DEFAULT_PUBLIC_SITE,
            ...action.payload,
          };
          state.loadedFromApi = true;
        }
      })
      .addCase(submitPublicEnquiry.pending, (state) => {
        state.enquirySubmitting = true;
        state.enquiryError = null;
      })
      .addCase(submitPublicEnquiry.fulfilled, (state) => {
        state.enquirySubmitting = false;
      })
      .addCase(submitPublicEnquiry.rejected, (state, action) => {
        state.enquirySubmitting = false;
        state.enquiryError =
          action.payload || 'Unable to submit enquiry. Please try again.';
      });
  },
});

export const { clearEnquiryError } = publicSiteSlice.actions;
export default publicSiteSlice.reducer;
