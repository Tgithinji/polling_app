import { supabase } from "./supabase";

export async function updatePoll(pollId: string, question: string): Promise<boolean> {
  const { error } = await supabase
    .from("polls")
    .update({ question })
    .eq("id", pollId);
  return !error;
}
