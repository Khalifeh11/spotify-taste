"use client";

import { useEffect, useState } from "react";
import { getTopTracks, getTopArtists } from "@/lib/spotify";
import { SectionCard } from "@/components/section-card";
import { TrackItem } from "@/components/track-item";
import { ArtistItem } from "@/components/artist-item";
import { RoastCard } from "@/components/roast-card";
import type { TimeRange, SpotifyTrack, SpotifyArtist } from "@/types/spotify";

const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: "Last 4 weeks",
  medium_term: "Last 6 months",
  long_term: "All time",
};

export function TopContent({ accessToken }: { accessToken: string }) {
  const [timeRange, setTimeRange] = useState<TimeRange>("short_term");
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
        const [tracksRes, artistsRes] = await Promise.all([
          getTopTracks(accessToken, timeRange),
          getTopArtists(accessToken, timeRange),
        ]);
        if (!cancelled) {
          setTracks(tracksRes.items);
          setArtists(artistsRes.items);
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
  }, [accessToken, timeRange]);

  return (
    <div className="w-full space-y-6">
      {/* Time range dropdown */}
      <div className="flex justify-end">
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          className="rounded-lg bg-[#282828] px-4 py-2 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-[#1DB954]"
        >
          {(Object.entries(TIME_RANGE_LABELS) as [TimeRange, string][]).map(
            ([range, label]) => (
              <option key={range} value={range}>
                {label}
              </option>
            )
          )}
        </select>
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

      {/* Two-column grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left column — Tracks */}
          <SectionCard title="Top Tracks">
            {tracks.length > 0 ? (
              <div className="space-y-1">
                {tracks.map((track, i) => (
                  <TrackItem key={track.id} track={track} rank={i + 1} />
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-zinc-400">No data available</p>
            )}
          </SectionCard>

          {/* Right column — Artists + Roast */}
          <div className="space-y-6">
            <SectionCard title="Top Artists">
              {artists.length > 0 ? (
                <div className="space-y-1">
                  {artists.map((artist, i) => (
                    <ArtistItem key={artist.id} artist={artist} rank={i + 1} />
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-zinc-400">No data available</p>
              )}
            </SectionCard>

            <RoastCard timeRange={timeRange} />
          </div>
        </div>
      )}
    </div>
  );
}
