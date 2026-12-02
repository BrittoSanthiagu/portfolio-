/* SETUP: Paste your Supabase project URL and anon/public key below.
   Never put a service_role key in browser code. */
window.PORTFOLIO_CONFIG = {
  SUPABASE_URL: "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE",
  SUPABASE_ANON_KEY: "PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE"
};
window.getPortfolioClient = function () {
  const c = window.PORTFOLIO_CONFIG;
  if (!c || c.SUPABASE_URL.includes("PASTE_") || c.SUPABASE_ANON_KEY.includes("PASTE_")) {
    throw new Error("Supabase is not configured. Follow README.txt and edit js/config.js.");
  }
  if (!window.supabase || !window.supabase.createClient) throw new Error("Supabase library did not load. Check your internet connection.");
  if (!window._portfolioSupabase) window._portfolioSupabase = window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
  return window._portfolioSupabase;
};