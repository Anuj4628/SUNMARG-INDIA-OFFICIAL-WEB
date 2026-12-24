/**
 * Public environment variables reader.
 * Only VITE_* variables are exposed to the client bundle.
 * Never store private API keys or credentials here.
 */
export const env = {
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://sunmargindia.com',
  siteName: import.meta.env.VITE_SITE_NAME || 'SUNMARG INDIA',
  ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID || '',
  gtmContainerId: import.meta.env.VITE_GTM_CONTAINER_ID || '',
  gscVerificationToken: import.meta.env.VITE_GSC_VERIFICATION_TOKEN || '',
  gbpProfileId: import.meta.env.VITE_GBP_PROFILE_ID || '',
};
