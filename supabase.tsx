import { createClient } from "@supabase/supabase-js";

const supabaseUrl = 'https://kdeejjnzwhqizsguyntw.supabase.co';
const supabaseKey = 'sb_publishable_NWGgyb9WPrkbqVSjMmfSZA_IZnn0NXF';

export const supabase = createClient(supabaseUrl, supabaseKey);