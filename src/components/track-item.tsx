import type { SpotifyTrack } from "@/types/spotify";

export function TrackItem({ track, rank }: { track: SpotifyTrack; rank: number }) {
  return (
    <div className="flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-zinc-800/50">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-xs font-bold text-black">
        {rank}
      </span>
      <div className="min-w-0">
        <p className="truncate font-semibold text-white">{track.name}</p>
        <p className="truncate text-sm text-zinc-300">
          {track.artists.map((a) => a.name).join(", ")}
          <span className="text-zinc-500"> · {track.album.name}</span>
        </p>
      </div>
    </div>
  );
}
