export type TimeRange = "short_term" | "medium_term" | "long_term";

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: { name: string; images: Array<{ url: string; height: number; width: number }> };
}

export interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
  images: Array<{ url: string; height: number; width: number }>;
}

export interface TopTracksResponse {
  items: SpotifyTrack[];
}

export interface TopArtistsResponse {
  items: SpotifyArtist[];
}
