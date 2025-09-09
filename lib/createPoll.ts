import { supabase } from "./supabase";
export async function createPoll(question: string, options: string[]): Promise<string | null> {
  // Get current user_id (replace with your auth logic)
  const user_id = typeof window !== "undefined" ? localStorage.getItem("user_id") : null;
  if (!user_id) {
    alert("User not found. Please log in before creating a poll.");
    return null;
  }
  // Insert poll
  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .insert({ question, user_id })
    .select()
    .single();
  if (pollError || !poll) {
    console.error("Poll creation error:", pollError);
    return null;
  }

  // Insert options
  const pollOptions = options.map((option_text: string) => ({ poll_id: poll.id, option_text }));
  const { error: optionsError } = await supabase
    .from("poll_options")
    .insert(pollOptions);
  if (optionsError) {
    console.error("Poll options creation error:", optionsError);
    return null;
  }

  return poll.id;
}
