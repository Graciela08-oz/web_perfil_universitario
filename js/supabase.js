const SUPABASE_URL = "https://fonttkbhldxvdkbylvtn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_bjkcwrBRgfF1RDdWlaccHw_sAguCxxS";

window.supabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
