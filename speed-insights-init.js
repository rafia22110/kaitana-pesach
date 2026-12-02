// =============================================
//  Vercel Speed Insights Initialization
//  Tracks web vitals and performance metrics
// =============================================

// Import and initialize Speed Insights
import { injectSpeedInsights } from './partykit/node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights with default configuration
// This will track Core Web Vitals (LCP, FID, CLS, FCP, TTFB)
injectSpeedInsights({
  debug: false, // Set to true in development to see console logs
  sampleRate: 1, // Track 100% of page views
});

console.log('✅ Vercel Speed Insights initialized');
