import { Profile } from './auth';

export type ElderStatus = 'ok' | 'missed_dose' | 'needs_refill' | 'sos';

export interface ElderConnection {
  id: string; // The connection ID
  caregiver_id: string;
  elder_id: string;
  status: 'pending' | 'active' | 'rejected';
  permissions?: string[]; // e.g., ['read_meds', 'edit_meds']
  created_at: string;
  
  // Joined data for convenience in the UI
  elder_profile?: Profile;
  
  // Computed or aggregated data for the dashboard
  current_status?: ElderStatus;
  adherence_rate?: number; // percentage 0-100
  last_active?: string;
}
