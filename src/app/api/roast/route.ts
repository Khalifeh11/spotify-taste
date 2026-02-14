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

  const topTracks = tracksRes.items.slice(0, 10).map((t) =>
    `${t.name} by ${t.artists.map((a) => a.name).join(", ")}`
  );
  const topArtists = artistsRes.items.slice(0, 10).map((a) => a.name);

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a brutally funny music critic. Given someone's top Spotify tracks and artists, roast their taste in 3-4 sentences. Be playful and savage but not mean-spirited. Reference specific artists/tracks from their list. No emoji.",
      },
      {
        role: "user",
        content: `Top tracks:\n${topTracks.join("\n")}\n\nTop artists:\n${topArtists.join("\n")}`,
      },
    ],
    max_tokens: 200,
  });

  const roast = completion.choices[0]?.message?.content ?? "Your taste is... indescribable.";

  return NextResponse.json({ roast });
}
