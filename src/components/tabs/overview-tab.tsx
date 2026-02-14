"use client";

import Image from "next/image";
import type { SpotifyTrack, SpotifyArtist } from "@/types/spotify";
import { TrackItem } from "@/components/track-item";
import { ArtistItem } from "@/components/artist-item";

function StatsBar({ artists }: { artists: SpotifyArtist[] }) {
  const allGenres = new Set(artists.flatMap((a) => a.genres));
  return (
    <div className="flex flex-wrap gap-3 text-sm text-[#B3B3B3]">
      <span className="rounded-full bg-[#282828] px-3 py-1">
        {allGenres.size} genres
      </span>
      <span className="rounded-full bg-[#282828] px-3 py-1">
        {artists.length} artists
      </span>
    </div>
  );
}

function TopFiveTrack({ track, rank }: { track: SpotifyTrack; rank: number }) {
  const imageUrl = track.album.images?.[1]?.url ?? track.album.images?.[0]?.url;
  return (
    <div className="animate-fade-in group flex items-center gap-4 rounded-xl bg-[#181818] p-3 transition-colors hover:bg-[#222]">
      <span className="w-6 shrink-0 text-center text-lg font-bold text-[#1DB954]">
        {rank}
      </span>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={track.album.name}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <div className="h-14 w-14 shrink-0 rounded-lg bg-zinc-800" />
      )}
      <div className="min-w-0">
        <p className="truncate font-semibold text-white">{track.name}</p>
        <p className="truncate text-sm text-[#B3B3B3]">
          {track.artists.map((a) => a.name).join(", ")}
        </p>
      </div>
    </div>
  );
}

function TopFiveArtist({ artist, rank }: { artist: SpotifyArtist; rank: number }) {
  const imageUrl = artist.images?.[1]?.url ?? artist.images?.[0]?.url;
  return (
    <div className="animate-fade-in group flex items-center gap-4 rounded-xl bg-[#181818] p-3 transition-colors hover:bg-[#222]">
      <span className="w-6 shrink-0 text-center text-lg font-bold text-[#1DB954]">
        {rank}
      </span>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={artist.name}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="h-14 w-14 shrink-0 rounded-full bg-zinc-800" />
      )}
      <div className="min-w-0">
        <p className="truncate font-semibold text-white">{artist.name}</p>
        {artist.genres.length > 0 && (
          <p className="truncate text-sm text-[#B3B3B3]">
            {artist.genres.slice(0, 3).join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

export function OverviewTab({
  tracks,
  artists,
}: {
  tracks: SpotifyTrack[];
  artists: SpotifyArtist[];
}) {
  const topTracks = tracks.slice(0, 5);
  const restTracks = tracks.slice(5);
  const topArtists = artists.slice(0, 5);
  const restArtists = artists.slice(5);

  return (
    <div className="animate-fade-in space-y-8">
      <StatsBar artists={artists} />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Tracks */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Top Tracks</h2>

          {topTracks.length > 0 ? (
            <>
              <div className="space-y-2">
                {topTracks.map((track, i) => (
                  <TopFiveTrack key={track.id} track={track} rank={i + 1} />
                ))}
              </div>

              {restTracks.length > 0 && (
                <div className="rounded-xl bg-[#181818] p-2">
                  {restTracks.map((track, i) => (
                    <TrackItem key={track.id} track={track} rank={i + 6} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="py-8 text-center text-zinc-400">No data available</p>
          )}
        </div>

        {/* Artists */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Top Artists</h2>

          {topArtists.length > 0 ? (
            <>
              <div className="space-y-2">
                {topArtists.map((artist, i) => (
                  <TopFiveArtist key={artist.id} artist={artist} rank={i + 1} />
                ))}
              </div>

              {restArtists.length > 0 && (
                <div className="rounded-xl bg-[#181818] p-2">
                  {restArtists.map((artist, i) => (
                    <ArtistItem key={artist.id} artist={artist} rank={i + 6} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="py-8 text-center text-zinc-400">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
