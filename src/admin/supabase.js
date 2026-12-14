import { createClient } from '@supabase/supabase-js';
import { SUPABASE_KEY, SUPABASE_OK, SUPABASE_URL } from '../content/store';

export const supabase = SUPABASE_OK ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;
export const BUCKET = 'medias';
