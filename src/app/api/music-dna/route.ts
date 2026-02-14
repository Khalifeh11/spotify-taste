import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import OpenAI from "openai";
import { authOptions } from "@/lib/auth";
import { getTopTracks, getTopArtists } from "@/lib/spotify";
import type { TimeRange } from "@/types/spotify";

const openai = new OpenAI();

const VALID_RANGES: TimeRange[] = ["short_term", "medium_term", "long_term"];

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const timeRange: TimeRange = VALID_RANGES.includes(body.timeRange)
    ? body.timeRange
    : "short_term";

  const [tracksRes, artistsRes] = await Promise.all([
    getTopTracks(session.accessToken, timeRange),
    getTopArtists(session.accessToken, timeRange),
  ]);

  const topTracks = tracksRes.items.slice(0, 15).map((t) =>
    `${t.name} by ${t.artists.map((a) => a.name).join(", ")}`
  );
  const topArtists = artistsRes.items.slice(0, 15).map((a) => a.name);
  const genres = [...new Set(artistsRes.items.flatMap((a) => a.genres))].slice(0, 20);

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are a music data analyst. Given someone's top Spotify tracks, artists, and genres, analyze their music DNA. Respond with ONLY valid JSON in this exact format:
{
  "genres": [
    { "name": "indie rock", "weight": 25 },
    { "name": "pop", "weight": 20 }
  ],
  "decades": [
    { "decade": "2020s", "percentage": 45 },
    { "decade": "2010s", "percentage": 30 },
    { "decade": "2000s", "percentage": 15 },
    { "decade": "1990s", "percentage": 10 }
  ],
  "mood": {
    "energy": 65,
    "valence": 50,
    "danceability": 55
  },
  "obscurityScore": 42
}

Rules:
- genres: top 6-10 genres, weights should roughly sum to 100
- decades: include only relevant decades, percentages must sum to 100
- mood: all values 0-100 (energy: calm→intense, valence: sad→happy, danceability: still→dance)
- obscurityScore: 0=completely mainstream, 100=extremely obscure. Base this on how well-known the artists are.
Be accurate and base your analysis on the actual music provided.`,
      },
      {
        role: "user",
        content: `Top tracks:\n${topTracks.join("\n")}\n\nTop artists:\n${topArtists.join("\n")}\n\nGenres:\n${genres.join(", ")}`,
      },
    ],
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    return NextResponse.json({ error: "No response" }, { status: 500 });
  }

  const parsed = JSON.parse(content);
  return NextResponse.json(parsed);
}
