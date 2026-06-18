import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  const tz = searchParams.get("tz") || "auto";

  if (!lat || !lon) {
    return NextResponse.json(
      { error: "مختصات مورد نیاز است" },
      { status: 400 }
    );
  }

  try {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      timezone: tz,
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m",
      hourly:
        "temperature_2m,weather_code,precipitation_probability,wind_speed_10m,relative_humidity_2m,apparent_temperature,is_day",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,wind_speed_10m_max,uv_index_max",
      forecast_days: "7",
      forecast_hours: "24",
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;

    const res = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "دریافت اطلاعات آب و هوا ناموفق بود" },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "ارتباط با سرور هواشناسی برقرار نشد" },
      { status: 500 }
    );
  }
}
