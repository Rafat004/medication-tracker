import { User as SupabaseUser } from '@supabase/supabase-js';

export type UserRole = 'elder' | 'caregiver';

export interface Profile {
  id: string; // references auth.users
  role: UserRole;
  first_name: string;
  last_name: string;
  emergency_contact?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuthState {
  user: SupabaseUser | null;
  profile: Profile | null;
  isLoading: boolean;
}
