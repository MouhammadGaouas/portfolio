import { NextResponse } from "next/server";

const GITHUB_USERNAME = "MouhammadGaouas";

export async function GET() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/events?per_page=100`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub events" },
        { status: res.status },
      );
    }

    const events = await res.json();
    return NextResponse.json({ events });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch GitHub events" },
      { status: 500 },
    );
  }
}
