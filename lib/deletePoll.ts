import { supabase } from "./supabase";

export async function deletePoll(pollId: string): Promise<boolean> {
  const { error } = await supabase
    .from("polls")
    .delete()
    .eq("id", pollId);
  return !error;
}
