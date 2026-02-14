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
        content: `You are a music personality analyst. Given someone's top Spotify tracks, artists, and genres, generate a personality profile. Respond with ONLY valid JSON in this exact format:
{
  "archetype": "A fun 3-5 word title like 'The Melancholic Indie Kid' or 'The Genre Nomad'",
  "traits": [
    { "name": "mainstream_vs_underground", "leftLabel": "Mainstream", "rightLabel": "Underground", "score": 65 },
    { "name": "chill_vs_energetic", "leftLabel": "Chill", "rightLabel": "Energetic", "score": 40 },
    { "name": "nostalgic_vs_trendy", "leftLabel": "Nostalgic", "rightLabel": "Trendy", "score": 55 },
    { "name": "emotional_vs_cerebral", "leftLabel": "Emotional", "rightLabel": "Cerebral", "score": 70 },
    { "name": "predictable_vs_adventurous", "leftLabel": "Predictable", "rightLabel": "Adventurous", "score": 45 }
  ],
  "vibeSummary": "2-3 sentences describing their listening personality. Be insightful and specific, referencing their actual taste."
}
Score is 0-100, where 0 = fully left label, 100 = fully right label. Be creative with the archetype name. Make the vibe summary personal and specific to their music taste.`,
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
