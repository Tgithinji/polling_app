"use client";

import { useAuth } from "@/app/auth/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import PollForm from "./PollForm";

export default function CreatePollPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  // Redirect to /auth if not logged in, but do it in an effect
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth");
    }
  }, [user, isLoading, router]);

  if (!user && !isLoading) {
    return null;
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Create a New Poll</h1>
      <PollForm />
    </main>
  );
}