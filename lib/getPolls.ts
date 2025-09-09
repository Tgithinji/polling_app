import { supabase } from "./supabase";

export async function getPolls() {
  const { data, error } = await supabase
    .from("polls")
    .select("id, question, created_at, user_id, poll_options(id, option_text)")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data || [];
}
