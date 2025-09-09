
"use client";

import Link from "next/link";
import { useAuth } from "./auth/context";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Header() {
  const { user, isLoading } = useAuth();
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth");
  };

  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="flex gap-4">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/polls" className="hover:underline">
            Polls
          </Link>
          <Link href="/create-poll" className="hover:underline">
            Create Poll
          </Link>
        </div>
        <div>
          {!isLoading &&
            (user ? (
              <div className="flex items-center gap-4">
                <span>{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
              >
                Login
              </Link>
            ))}
        </div>
      </nav>
    </header>
  );
}
