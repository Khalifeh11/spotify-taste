import type { TimeRange, TopTracksResponse, TopArtistsResponse } from "@/types/spotify";

export const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

export async function getTopTracks(
  accessToken: string,
  timeRange: TimeRange
): Promise<TopTracksResponse> {
  const response = await fetch(
    `${SPOTIFY_API_BASE}/me/top/tracks?limit=20&time_range=${timeRange}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (response.status === 401) {
    throw new Error("TOKEN_EXPIRED");
  }

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  return response.json();
}

export async function getTopArtists(
  accessToken: string,
  timeRange: TimeRange
): Promise<TopArtistsResponse> {
  const response = await fetch(
    `${SPOTIFY_API_BASE}/me/top/artists?limit=20&time_range=${timeRange}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (response.status === 401) {
    throw new Error("TOKEN_EXPIRED");
  }

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  return response.json();
}
