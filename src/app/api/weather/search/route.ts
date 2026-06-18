import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=8&language=fa&format=json`;

    const res = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "خطا در جستجوی شهر" },
        { status: 502 }
      );
    }

    const data = await res.json();

    const results = (data.results ?? []).map((r: any) => ({
      id: r.id,
      name: r.name,
      country: r.country,
      countryCode: r.country_code,
      admin1: r.admin1,
      latitude: r.latitude,
      longitude: r.longitude,
      timezone: r.timezone,
    }));

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { error: "ارتباط با سرور جستجو برقرار نشد" },
      { status: 500 }
    );
  }
}
