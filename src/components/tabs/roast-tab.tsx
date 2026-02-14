"use client";

import { useEffect, useRef, useState } from "react";
import type { TimeRange } from "@/types/spotify";

function TypewriterTextInner({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        indexRef.current++;
        setDisplayed(text.slice(0, indexRef.current));
      } else {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <span className="animate-pulse text-[#1DB954]">|</span>
      )}
    </span>
  );
}

function TypewriterText({ text }: { text: string }) {
  // key forces remount on text change, resetting state without setState in effect
  return <TypewriterTextInner key={text} text={text} />;
}

export function RoastTab({ timeRange }: { timeRange: TimeRange }) {
  const [roast, setRoast] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasAutoTriggered = useRef(false);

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

  useEffect(() => {
    if (!hasAutoTriggered.current && !roast && !loading) {
      hasAutoTriggered.current = true;
      generateRoast();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="animate-fade-in flex min-h-[400px] flex-col items-center justify-center px-4">
      {loading && (
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#282828] border-t-[#1DB954]" />
          <span className="text-[#B3B3B3]">Preparing your roast...</span>
        </div>
      )}

      {error && (
        <div className="text-center">
          <p className="mb-4 text-red-400">{error}</p>
          <button
            onClick={generateRoast}
            className="rounded-full bg-[#1DB954] px-6 py-2.5 text-sm font-semibold text-black transition-all hover:brightness-110"
          >
            Try Again
          </button>
        </div>
      )}

      {roast && !loading && (
        <div className="w-full max-w-2xl space-y-8 text-center">
          {/* Roast card */}
          <div className="relative rounded-2xl bg-[#181818] p-8 md:p-12">
            {/* Quotation marks */}
            <span className="absolute left-4 top-2 text-6xl leading-none text-[#1DB954] opacity-30">
              &ldquo;
            </span>
            <span className="absolute bottom-2 right-4 text-6xl leading-none text-[#1DB954] opacity-30">
              &rdquo;
            </span>

            <p className="relative z-10 text-lg leading-relaxed text-[#e0e0e0] md:text-xl">
              <TypewriterText text={roast} />
            </p>
          </div>

          {/* Roast again button */}
          <button
            onClick={generateRoast}
            className="inline-flex items-center gap-2 rounded-full bg-[#282828] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#333]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M1 4v6h6M23 20v-6h-6" />
              <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" />
            </svg>
            Roast Again
          </button>
        </div>
      )}
    </div>
  );
}
