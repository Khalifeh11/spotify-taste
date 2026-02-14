"use client";

import { useEffect, useRef, useState } from "react";
import type { TimeRange, MusicDNAData } from "@/types/spotify";

const GENRE_COLORS = [
  "bg-[#1DB954]", "bg-[#1ed760]", "bg-[#169c46]",
  "bg-[#b49bc8]", "bg-[#e8115b]", "bg-[#f59b23]",
  "bg-[#509bf5]", "bg-[#148a08]", "bg-[#ff6437]",
  "bg-[#8c67ab]",
];

function GenreChips({ genres }: { genres: MusicDNAData["genres"] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3B3B3]">
        Genre Breakdown
      </h3>
      <div className="flex flex-wrap gap-2">
        {genres.map((genre, i) => (
          <span
            key={genre.name}
            className={`${GENRE_COLORS[i % GENRE_COLORS.length]} animate-fade-in rounded-full px-3 py-1.5 text-xs font-semibold text-black`}
            style={{
              fontSize: `${Math.max(0.7, Math.min(1, genre.weight / 20))}rem`,
              animationDelay: `${i * 50}ms`,
            }}
          >
            {genre.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function DecadeBars({ decades }: { decades: MusicDNAData["decades"] }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3B3B3]">
        Decade Distribution
      </h3>
      <div className="space-y-2">
        {decades.map((d) => (
          <div key={d.decade} className="flex items-center gap-3">
            <span className="w-10 shrink-0 text-right text-xs text-[#B3B3B3]">
              {d.decade}
            </span>
            <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#282828]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1DB954] to-[#1ed760] transition-all duration-1000 ease-out"
                style={{ width: animated ? `${d.percentage}%` : "0%" }}
              />
            </div>
            <span className="w-10 shrink-0 text-xs text-[#B3B3B3]">
              {d.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MoodSpectrum({ mood }: { mood: MusicDNAData["mood"] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3B3B3]">
        Mood Spectrum
      </h3>
      <div className="space-y-3">
        {[
          { label: "Energy", value: mood.energy, left: "Chill", right: "Hype" },
          { label: "Valence", value: mood.valence, left: "Sad", right: "Happy" },
          { label: "Danceability", value: mood.danceability, left: "Still", right: "Dance" },
        ].map((m) => (
          <div key={m.label} className="space-y-1">
            <div className="flex justify-between text-xs text-[#535353]">
              <span>{m.left}</span>
              <span>{m.right}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-gradient-to-r from-[#509bf5] via-[#b49bc8] to-[#e8115b]">
              <div className="relative h-full">
                <div
                  className="absolute top-0 h-full w-1.5 rounded-full bg-white shadow-md transition-all duration-1000"
                  style={{ left: `${m.value}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ObscurityGauge({ score }: { score: number }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const label =
    score < 25 ? "Mainstream" :
    score < 50 ? "Casual Explorer" :
    score < 75 ? "Deep Diver" :
    "Underground";

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3B3B3]">
        Obscurity Score
      </h3>
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-[#181818] p-6">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle
              cx="60" cy="60" r="50"
              fill="none" stroke="#282828" strokeWidth="10"
            />
            <circle
              cx="60" cy="60" r="50"
              fill="none" stroke="#1DB954" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (1 - (animated ? score : 0) / 100)}`}
              className="transition-all duration-1500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white">{score}</span>
          </div>
        </div>
        <span className="text-sm font-medium text-[#1DB954]">{label}</span>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-8 w-20 rounded-full bg-[#282828]" />
        ))}
      </div>
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-4 rounded-full bg-[#282828]" />
        ))}
      </div>
      <div className="mx-auto h-32 w-32 rounded-full bg-[#282828]" />
    </div>
  );
}

export function MusicDNATab({
  timeRange,
  onGenerated,
}: {
  timeRange: TimeRange;
  onGenerated?: (data: MusicDNAData) => void;
}) {
  const [data, setData] = useState<MusicDNAData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchedRange = useRef<TimeRange | null>(null);

  useEffect(() => {
    if (fetchedRange.current === timeRange && data) return;

    async function fetchDNA() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/music-dna", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ timeRange }),
        });

        if (!res.ok) throw new Error("Failed to generate music DNA");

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

    fetchDNA();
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
      <GenreChips genres={data.genres} />
      <div className="rounded-2xl bg-[#181818] p-6">
        <DecadeBars decades={data.decades} />
      </div>
      <div className="rounded-2xl bg-[#181818] p-6">
        <MoodSpectrum mood={data.mood} />
      </div>
      <ObscurityGauge score={data.obscurityScore} />
    </div>
  );
}
