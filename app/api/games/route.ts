import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GAMEBRAIN_API_KEY = process.env.GAMEBRAIN_API_KEY;

export async function GET(request: Request): Promise<NextResponse> {
    const { searchParams } = new URL(request.url);
    const game = searchParams.get("game");

    if (!game) {
        return NextResponse.json({ error: "No [query] provided" }, { status: 400 });
    }

    const res = await fetch(
        `https://api.gamebrain.co/v1/games?query=${game}`,
        {
            headers: {
                "x-api-key": GAMEBRAIN_API_KEY!,
            },
        }
    );

    if (res.status === 429) {
        return NextResponse.json({ error: "API rate limit exceeded, try again later" }, { status: 429 });
    }

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}