import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Review {
  id: string;
  hostel_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Booking {
  id: string;
  hostel_id: string;
  user_name: string;
  gender: string;
  age: number;
  phone: string;
  days: number;
  total_amount: number;
  created_at: string;
}
