"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import html2canvas from "html2canvas";
import type { SpotifyTrack, SpotifyArtist, PersonalityData, MusicDNAData } from "@/types/spotify";

export function ShareTab({
  tracks,
  artists,
  personality,
  dna,
  userName,
  userImage,
}: {
  tracks: SpotifyTrack[];
  artists: SpotifyArtist[];
  personality: PersonalityData | null;
  dna: MusicDNAData | null;
  userName?: string | null;
  userImage?: string | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  async function downloadCard() {
    if (!cardRef.current) return;
    setDownloading(true);

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#121212",
        scale: 2,
        useCORS: true,
      });
      const link = document.createElement("a");
      link.download = "spotify-taste-card.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      // silently fail
    } finally {
      setDownloading(false);
    }
  }

  const topTracks = tracks.slice(0, 3);
  const topArtists = artists.slice(0, 3);
  const topGenres = dna?.genres.slice(0, 4).map((g) => g.name) ?? [];

  return (
    <div className="animate-fade-in flex flex-col items-center gap-8">
      {/* Card preview */}
      <div
        ref={cardRef}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-[#181818] to-[#0a0a0a] p-8"
      >
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          {userImage && (
            <Image
              src={userImage}
              alt={userName ?? "Profile"}
              width={48}
              height={48}
              className="rounded-full"
            />
          )}
          <div>
            {userName && (
              <p className="font-bold text-white">{userName}</p>
            )}
            <p className="text-xs text-[#1DB954]">Spotify Taste Card</p>
          </div>
        </div>

        {/* Archetype */}
        {personality && (
          <div className="mb-6 rounded-xl bg-[#1DB954]/10 p-4 text-center">
            <p className="text-xs uppercase tracking-widest text-[#1DB954]">
              Listener Archetype
            </p>
            <p className="mt-1 text-lg font-bold text-white">
              {personality.archetype}
            </p>
          </div>
        )}

        {/* Top tracks */}
        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3]">
            Top Tracks
          </p>
          {topTracks.map((track, i) => (
            <p key={track.id} className="truncate text-sm text-white">
              <span className="text-[#1DB954]">{i + 1}.</span>{" "}
              {track.name}{" "}
              <span className="text-[#535353]">
                - {track.artists.map((a) => a.name).join(", ")}
              </span>
            </p>
          ))}
        </div>

        {/* Top artists */}
        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3]">
            Top Artists
          </p>
          {topArtists.map((artist, i) => (
            <p key={artist.id} className="truncate text-sm text-white">
              <span className="text-[#1DB954]">{i + 1}.</span>{" "}
              {artist.name}
            </p>
          ))}
        </div>

        {/* Genre chips */}
        {topGenres.length > 0 && (
          <div className="mb-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3]">
              Top Genres
            </p>
            <div className="flex flex-wrap gap-1.5">
              {topGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-[#1DB954]/20 px-2.5 py-0.5 text-xs font-medium text-[#1DB954]"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Obscurity */}
        {dna && (
          <div className="flex items-center justify-between rounded-xl bg-[#282828] px-4 py-2.5">
            <span className="text-xs text-[#B3B3B3]">Obscurity Score</span>
            <span className="text-lg font-bold text-[#1DB954]">
              {dna.obscurityScore}/100
            </span>
          </div>
        )}

        {/* Footer */}
        <p className="mt-6 text-center text-[10px] text-[#535353]">
          spotifytaste.app
        </p>
      </div>

      {/* Download button */}
      <button
        onClick={downloadCard}
        disabled={downloading}
        className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-8 py-3 font-semibold text-black transition-all hover:brightness-110 disabled:opacity-50"
      >
        {downloading ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
            Generating...
          </>
        ) : (
          <>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download Card
          </>
        )}
      </button>
    </div>
  );
}
