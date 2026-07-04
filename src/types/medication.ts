export interface Medication {
  id: string;
  user_id: string; // the elder's user ID
  name: string;
  dosage: string; // e.g., "500mg"
  frequency: string; // e.g., "Twice a day"
  instructions?: string; // e.g., "Take with food"
  icon?: string; // e.g., "pill" or "water"
  color?: string; // a hex color or class name to represent the pill visually
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ScheduleStatus = 'pending' | 'taken' | 'missed' | 'snoozed';

export interface Schedule {
  id: string;
  medication_id: string;
  user_id: string;
  scheduled_time: string; // ISO 8601 string or time string
  status: ScheduleStatus;
  taken_at?: string;
  medication?: Medication; // joined data
}
