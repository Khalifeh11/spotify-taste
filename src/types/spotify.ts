export type TimeRange = "short_term" | "medium_term" | "long_term";

export type TabId = "overview" | "roast" | "personality" | "dna" | "share";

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

export interface PersonalityData {
  archetype: string;
  traits: Array<{ name: string; leftLabel: string; rightLabel: string; score: number }>;
  vibeSummary: string;
}

export interface MusicDNAData {
  genres: Array<{ name: string; weight: number }>;
  decades: Array<{ decade: string; percentage: number }>;
  mood: { energy: number; valence: number; danceability: number };
  obscurityScore: number;
}
