"use client";

import { useEffect, useState } from "react";
import { getTopTracks, getTopArtists } from "@/lib/spotify";
import { PillButton } from "@/components/pill-button";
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
    <div className="w-full max-w-2xl space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {(["tracks", "artists"] as const).map((type) => (
          <PillButton
            key={type}
            active={contentType === type}
            onClick={() => setContentType(type)}
          >
            Top {type.charAt(0).toUpperCase() + type.slice(1)}
          </PillButton>
        ))}
      </div>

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

      {loading && <p className="text-center text-zinc-400">Loading...</p>}

      {error && <p className="text-center text-red-400">{error}</p>}

      {!loading && !error && (
        <ol className="space-y-2">
          {contentType === "tracks" &&
            tracks.map((track, i) => (
              <li key={track.id} className="text-sm text-zinc-200">
                <span className="text-zinc-500">{i + 1}.</span> {track.name}{" "}
                <span className="text-zinc-400">
                  — {track.artists.map((a) => a.name).join(", ")} —{" "}
                  {track.album.name}
                </span>
              </li>
            ))}

          {contentType === "artists" &&
            artists.map((artist, i) => (
              <li key={artist.id} className="text-sm text-zinc-200">
                <span className="text-zinc-500">{i + 1}.</span> {artist.name}{" "}
                {artist.genres.length > 0 && (
                  <span className="text-zinc-400">
                    — {artist.genres.join(", ")}
                  </span>
                )}
              </li>
            ))}

          {((contentType === "tracks" && tracks.length === 0) ||
            (contentType === "artists" && artists.length === 0)) && (
            <p className="text-center text-zinc-400">No data available</p>
          )}
        </ol>
      )}
    </div>
  );
}
