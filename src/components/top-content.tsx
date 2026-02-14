"use client";

import { useEffect, useState } from "react";
import { getTopTracks, getTopArtists } from "@/lib/spotify";
import { TabNav } from "@/components/tab-nav";
import { OverviewTab } from "@/components/tabs/overview-tab";
import { RoastTab } from "@/components/tabs/roast-tab";
import { PersonalityTab } from "@/components/tabs/personality-tab";
import { MusicDNATab } from "@/components/tabs/music-dna-tab";
import { ShareTab } from "@/components/tabs/share-tab";
import type { TabId, TimeRange, SpotifyTrack, SpotifyArtist, PersonalityData, MusicDNAData } from "@/types/spotify";

const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: "Last 4 weeks",
  medium_term: "Last 6 months",
  long_term: "All time",
};

export function TopContent({
  accessToken,
  userName,
  userImage,
}: {
  accessToken: string;
  userName?: string | null;
  userImage?: string | null;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [timeRange, setTimeRange] = useState<TimeRange>("short_term");
  const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
  const [artists, setArtists] = useState<SpotifyArtist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cached AI data — shared with Share tab
  const [personality, setPersonality] = useState<PersonalityData | null>(null);
  const [dna, setDna] = useState<MusicDNAData | null>(null);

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
    // Reset AI caches when time range changes
    setPersonality(null);
    setDna(null);

    return () => { cancelled = true; };
  }, [accessToken, timeRange]);

  return (
    <div className="w-full space-y-6">
      {/* Header: tabs + time range */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          className="shrink-0 rounded-lg bg-[#282828] px-4 py-2 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-[#1DB954]"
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
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#282828] border-t-[#1DB954]" />
          <span className="text-zinc-400">Loading...</span>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-center text-red-400">{error}</p>}

      {/* Tab content */}
      {!loading && !error && (
        <div className="min-h-[400px]">
          {activeTab === "overview" && (
            <OverviewTab tracks={tracks} artists={artists} />
          )}
          {activeTab === "roast" && (
            <RoastTab timeRange={timeRange} />
          )}
          {activeTab === "personality" && (
            <PersonalityTab timeRange={timeRange} onGenerated={setPersonality} />
          )}
          {activeTab === "dna" && (
            <MusicDNATab timeRange={timeRange} onGenerated={setDna} />
          )}
          {activeTab === "share" && (
            <ShareTab
              tracks={tracks}
              artists={artists}
              personality={personality}
              dna={dna}
              userName={userName}
              userImage={userImage}
            />
          )}
        </div>
      )}
    </div>
  );
}
