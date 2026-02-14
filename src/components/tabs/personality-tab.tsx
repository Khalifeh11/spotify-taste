"use client";

import { useEffect, useRef, useState } from "react";
import type { TimeRange, PersonalityData } from "@/types/spotify";

function TraitBar({
  trait,
  index,
}: {
  trait: PersonalityData["traits"][number];
  index: number;
}) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100 + index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-[#B3B3B3]">
        <span>{trait.leftLabel}</span>
        <span>{trait.rightLabel}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[#282828]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1DB954] to-[#1ed760] transition-all duration-1000 ease-out"
          style={{ width: animated ? `${trait.score}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="flex flex-col items-center gap-3">
        <div className="h-6 w-48 rounded-full bg-[#282828]" />
        <div className="h-10 w-72 rounded-lg bg-[#282828]" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between">
              <div className="h-3 w-20 rounded bg-[#282828]" />
              <div className="h-3 w-20 rounded bg-[#282828]" />
            </div>
            <div className="h-2.5 rounded-full bg-[#282828]" />
          </div>
        ))}
      </div>
      <div className="mx-auto h-16 w-full max-w-md rounded-lg bg-[#282828]" />
    </div>
  );
}

export function PersonalityTab({
  timeRange,
  onGenerated,
}: {
  timeRange: TimeRange;
  onGenerated?: (data: PersonalityData) => void;
}) {
  const [data, setData] = useState<PersonalityData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchedRange = useRef<TimeRange | null>(null);

  useEffect(() => {
    if (fetchedRange.current === timeRange && data) return;

    async function fetchPersonality() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/personality", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ timeRange }),
        });

        if (!res.ok) throw new Error("Failed to generate personality");

        const json = await res.json();
        setData(json);
        onGenerated?.(json);
        fetchedRange.current = timeRange;
      } catch {
        setError("Something went wrong. Try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchPersonality();
  }, [timeRange]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <Skeleton />;

  if (error) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-8">
      {/* Archetype */}
      <div className="text-center">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-[#1DB954]">
          Your Listener Archetype
        </p>
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {data.archetype}
        </h2>
      </div>

      {/* Trait Bars */}
      <div className="space-y-5 rounded-2xl bg-[#181818] p-6">
        {data.traits.map((trait, i) => (
          <TraitBar key={trait.name} trait={trait} index={i} />
        ))}
      </div>

      {/* Vibe Summary */}
      <div className="rounded-2xl bg-[#181818] p-6">
        <p className="text-center leading-relaxed text-[#B3B3B3]">
          {data.vibeSummary}
        </p>
      </div>
    </div>
  );
}
