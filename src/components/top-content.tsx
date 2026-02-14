"use client";

import { useEffect, useState } from "react";
import { getTopTracks, getTopArtists } from "@/lib/spotify";
import { PillButton } from "@/components/pill-button";
import { SectionCard } from "@/components/section-card";
import { TrackItem } from "@/components/track-item";
import { ArtistItem } from "@/components/artist-item";
import { RoastCard } from "@/components/roast-card";
import type { TimeRange, SpotifyTrack, SpotifyArtist } from "@/types/spotify";

type ContentType = "tracks" | "artists";

const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: "Last 4 weeks",
  medium_term: "Last 6 months",
  long_term: "All time",
};

export function TopContent({ accessToken }: { accessToken: string }) {
  const [timeRange, setTimeRange] = useState<TimeRange>("short_term");
  const [contentType, setContentType] = useState<ContentType>("tracks");
  const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
  const [artists, setArtists] = useState<SpotifyArtist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        if (contentType === "tracks") {
          const res = await getTopTracks(accessToken, timeRange);
          if (!cancelled) setTracks(res.items);
        } else {
          const res = await getTopArtists(accessToken, timeRange);
          if (!cancelled) setArtists(res.items);
        }
      } catch (err) {
        if (cancelled) return;
        if (err instanceof Error && err.message === "TOKEN_EXPIRED") {
          setError("Your session has expired. Please sign out and sign back in.");
        } else {
          setError("Failed to load data. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, [accessToken, timeRange, contentType]);

  return (
    <div className="w-full space-y-6">
      {/* Content type toggle */}
      <div className="flex justify-center gap-6">
        {(["tracks", "artists"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setContentType(type)}
            className={`text-lg font-semibold transition-colors ${
              contentType === type
                ? "text-white border-b-2 border-green-500 pb-1"
                : "text-zinc-500 hover:text-zinc-300 pb-1"
            }`}
          >
            Top {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Time range pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.entries(TIME_RANGE_LABELS) as [TimeRange, string][]).map(
          ([range, label]) => (
            <PillButton
              key={range}
              active={timeRange === range}
              onClick={() => setTimeRange(range)}
            >
              {label}
            </PillButton>
          )
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-2 py-12">
          <svg className="h-5 w-5 animate-spin text-zinc-400" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-zinc-400">Loading...</span>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-center text-red-400">{error}</p>}

      {/* Content */}
      {!loading && !error && (
        <SectionCard>
          {contentType === "tracks" && tracks.length > 0 && (
            <div className="space-y-1">
              {tracks.map((track, i) => (
                <TrackItem key={track.id} track={track} rank={i + 1} />
              ))}
            </div>
          )}

          {contentType === "artists" && artists.length > 0 && (
            <div className="space-y-1">
              {artists.map((artist, i) => (
                <ArtistItem key={artist.id} artist={artist} rank={i + 1} />
              ))}
            </div>
          )}

          {((contentType === "tracks" && tracks.length === 0) ||
            (contentType === "artists" && artists.length === 0)) && (
            <p className="py-8 text-center text-zinc-400">No data available</p>
          )}
        </SectionCard>
      )}

      {/* Roast card */}
      <RoastCard timeRange={timeRange} />
    </div>
  );
}
