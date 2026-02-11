"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/auth");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Welcome to the App</h1>
      
      {session ? (
        <div className="bg-white p-8 rounded-lg shadow-md border text-center">
          <p className="mb-4">Signed in as:</p>
          <p className="font-mono bg-gray-100 p-2 rounded mb-6 text-black">
            {session.user.email}
          </p>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Sign out
          </button>
        </div>
      ) : (
        <div className="animate-pulse">Loading session...</div>
      )}
    </div>
  );
}
