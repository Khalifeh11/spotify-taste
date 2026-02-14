import Image from "next/image";
import type { SpotifyArtist } from "@/types/spotify";

export function ArtistItem({ artist, rank }: { artist: SpotifyArtist; rank: number }) {
  const imageUrl = artist.images?.[2]?.url ?? artist.images?.[0]?.url;

  return (
    <div className="flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-zinc-800/50">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-xs font-bold text-black">
        {rank}
      </span>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={artist.name}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="h-12 w-12 shrink-0 rounded-full bg-zinc-800" />
      )}
      <div className="min-w-0">
        <p className="truncate font-semibold text-white">{artist.name}</p>
        {artist.genres.length > 0 && (
          <p className="truncate text-sm text-zinc-400">
            {artist.genres.slice(0, 3).join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
