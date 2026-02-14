"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.replace("/dashboard");
    }
  }, [session, router]);

  if (status === "loading" || session) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <button
        onClick={() => signIn("spotify", { callbackUrl: "/dashboard" })}
        className="rounded-full bg-[#1DB954] px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#1ed760]"
      >
        Sign in with Spotify
      </button>
    </div>
  );
}
