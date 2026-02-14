import Image from "next/image";
import type { SpotifyTrack } from "@/types/spotify";

export function TrackItem({ track, rank }: { track: SpotifyTrack; rank: number }) {
  const imageUrl = track.album.images?.[2]?.url ?? track.album.images?.[0]?.url;

  return (
    <div className="flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#1e1e1e]">
      <span className="w-6 shrink-0 text-right text-sm font-medium text-[#535353]">
        {rank}
      </span>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={track.album.name}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded object-cover"
        />
      ) : (
        <div className="h-12 w-12 shrink-0 rounded bg-zinc-800" />
      )}
      <div className="min-w-0">
        <p className="truncate font-semibold text-white">{track.name}</p>
        <p className="truncate text-sm text-[#B3B3B3]">
          {track.artists.map((a) => a.name).join(", ")}
          <span className="text-[#535353]"> · {track.album.name}</span>
        </p>
      </div>
    </div>
  );
}
