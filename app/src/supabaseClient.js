import{createClient} from '@supabase/supabase-js';
const supabaseUrl = 'https://sdxwawpvzbepblhtszhk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkeHdhd3B2emJlcGJsaHRzemhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNjQxNTgsImV4cCI6MjA5MTk0MDE1OH0.MnhLRUto-mAf38-wGcgN4K94Mhrvx93SlO3zUdonGOg';
export const supabase = createClient(supabaseUrl, supabaseKey);
//Banco do SupaBase utilizado com o unico intuito de realizar testes e ver as funcionalidades