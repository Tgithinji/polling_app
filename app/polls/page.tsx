"use client";

import { useEffect, useState } from "react";
import { getPolls } from "../../lib/getPolls";
// import { useAuth } from "@/app/auth/context"; // Uncomment if you have auth

export default function PollsPage() {
  // const { user, isLoading } = useAuth(); // Uncomment if you have auth
  type PollOption = { id: string; option_text: string };
  type Poll = { id: string; question: string; created_at: string; poll_options: PollOption[]; user_id: string };
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const CURRENT_USER_ID = typeof window !== "undefined" ? localStorage.getItem("user_id") : null;

  async function handleDelete(pollId: string) {
    const { deletePoll } = await import("../../lib/deletePoll");
    const success = await deletePoll(pollId);
    if (success) {
      setPolls((prev) => prev.filter((p) => p.id !== pollId));
    } else {
      alert("Failed to delete poll.");
    }
  }
  // const userId = user?.id; // Uncomment if you have auth

  useEffect(() => {
    (async () => {
      const data = await getPolls();
      setPolls(data);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Polls</h1>
      {polls.length === 0 ? (
        <p>No polls available.</p>
      ) : (
        <div className="space-y-6">
          {polls.map((poll) => (
            <div key={poll.id} className="border rounded p-4">
              <h2 className="text-lg font-semibold mb-2">{poll.question}</h2>
              <ul className="list-disc pl-6">
                {poll.poll_options?.map((opt) => (
                  <li key={opt.id}>{opt.option_text}</li>
                ))}
              </ul>
              {poll.user_id && poll.user_id === CURRENT_USER_ID && (
                <div className="mt-2 flex gap-2">
                  <button className="text-blue-600 underline" onClick={() => alert('Edit functionality coming soon!')}>Edit</button>
                  <button className="text-red-600 underline" onClick={() => handleDelete(poll.id)}>Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}