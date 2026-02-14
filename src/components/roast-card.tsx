"use client";

import { useState } from "react";
import { SectionCard } from "@/components/section-card";
import type { TimeRange } from "@/types/spotify";

export function RoastCard({ timeRange }: { timeRange: TimeRange }) {
  const [roast, setRoast] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generateRoast() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timeRange }),
      });

      if (!res.ok) throw new Error("Failed to generate roast");

      const data = await res.json();
      setRoast(data.roast);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5 text-[#1DB954]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
          <h2 className="text-lg font-semibold text-white">AI Roast</h2>
        </div>

        {!roast && !loading && (
          <button
            onClick={generateRoast}
            className="rounded-full bg-[#1DB954] px-6 py-2 text-sm font-semibold text-black transition-all hover:brightness-110"
          >
            Roast My Taste
          </button>
        )}

        {loading && (
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 animate-spin text-zinc-400" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span className="text-zinc-400">Preparing your roast...</span>
          </div>
        )}

        {error && <p className="text-red-400">{error}</p>}

        {roast && !loading && (
          <div className="space-y-3">
            <blockquote className="border-l-4 border-[#1DB954] pl-4 leading-relaxed text-[#B3B3B3]">
              {roast}
            </blockquote>
            <button
              onClick={generateRoast}
              className="rounded-full bg-[#282828] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
            >
              Roast me again
            </button>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
