import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const tableName = process.env.NEXT_PUBLIC_TABLE_NAME || 'mobile_sales';

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitForm(formData) {
  if (!supabase) throw new Error('Supabase not configured');
  
  const { data, error } = await supabase
    .from(tableName)
    .insert([{
      website_name: process.env.NEXT_PUBLIC_WEBSITE_NAME || 'Website',
      ...formData,
      metadata: {},
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null
    }]);
  
  if (error) throw error;
  return data;
}
