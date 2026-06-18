"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CloudSun, AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { CitySearch, CityResult } from "@/components/city-search";
import { CurrentWeather } from "@/components/current-weather";
import { WeatherDetails } from "@/components/weather-details";
import { HourlyForecast } from "@/components/hourly-forecast";
import { DailyForecast } from "@/components/daily-forecast";
import { WeatherBackground } from "@/components/weather-background";
import {
  getWeatherInfo,
  getWeatherGradient,
} from "@/lib/weather";

const DEFAULT_CITIES: CityResult[] = [
  {
    id: 112931,
    name: "تهران",
    country: "ایران",
    countryCode: "IR",
    admin1: "تهران",
    latitude: 35.6944,
    longitude: 51.4215,
    timezone: "Asia/Tehran",
  },
  {
    id: 127366,
    name: "مشهد",
    country: "ایران",
    countryCode: "IR",
    admin1: "خراسان رضوی",
    latitude: 36.3155,
    longitude: 59.5308,
    timezone: "Asia/Tehran",
  },
  {
    id: 127082,
    name: "اصفهان",
    country: "ایران",
    countryCode: "IR",
    admin1: "اصفهان",
    latitude: 32.6539,
    longitude: 51.666,
    timezone: "Asia/Tehran",
  },
  {
    id: 127261,
    name: "شیراز",
    country: "ایران",
    countryCode: "IR",
    admin1: "فارس",
    latitude: 29.5918,
    longitude: 52.5837,
    timezone: "Asia/Tehran",
  },
  {
    id: 128324,
    name: "تبریز",
    country: "ایران",
    countryCode: "IR",
    admin1: "آذربایجان شرقی",
    latitude: 38.0667,
    longitude: 46.2833,
    timezone: "Asia/Tehran",
  },
];

export default function Home() {
  const [city, setCity] = useState<CityResult>(DEFAULT_CITIES[0]);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (selected: CityResult) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/weather/forecast?lat=${selected.latitude}&lon=${selected.longitude}&tz=${
          selected.timezone ?? "auto"
        }`
      );
      if (!res.ok) throw new Error("خطا در دریافت اطلاعات");
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setData(json);
    } catch (e: any) {
      setError(e.message || "خطایی رخ داد");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(city);
  }, [city, fetchWeather]);

  const current = data?.current;
  const hourly = data?.hourly;
  const daily = data?.daily;
  const utcOffsetSeconds = data?.utc_offset_seconds ?? 0;

  const info = current ? getWeatherInfo(current.weather_code) : null;
  const isDay = current?.is_day === 1;
  const gradient = info
    ? getWeatherGradient(info.kind, isDay)
    : "from-sky-400 via-blue-500 to-blue-600";

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Dynamic gradient background */}
      <div
        className={`fixed inset-0 bg-gradient-to-b ${gradient} transition-all duration-700`}
      />

      {/* Weather animation layer */}
      {info && (
        <div className="fixed inset-0">
          <WeatherBackground kind={info.kind} isDay={isDay} />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2 text-white">
                <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  <CloudSun className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold leading-tight">
                    هواشناس
                  </h1>
                  <p className="text-[11px] sm:text-xs text-white/70 leading-tight">
                    پیش‌بینی آب و هوا
                  </p>
                </div>
              </div>
              <button
                onClick={() => fetchWeather(city)}
                disabled={loading}
                className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors disabled:opacity-50"
                aria-label="به‌روزرسانی"
              >
                <RefreshCw
                  className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
                />
              </button>
            </div>

            <CitySearch onSelect={setCity} />

            {/* Quick city chips */}
            <div className="flex items-center gap-2 mt-3 overflow-x-auto custom-scroll pb-1">
              {DEFAULT_CITIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCity(c)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs sm:text-sm border transition-colors ${
                    city.id === c.id
                      ? "bg-white/25 border-white/40 text-white"
                      : "bg-white/10 border-white/15 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-24 text-white"
                >
                  <Loader2 className="w-10 h-10 animate-spin mb-4" />
                  <p className="text-white/80">در حال دریافت اطلاعات آب و هوا…</p>
                </motion.div>
              )}

              {error && !loading && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-3xl p-8 flex flex-col items-center text-center"
                >
                  <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
                  <h3 className="text-lg font-semibold mb-1">خطا در دریافت اطلاعات</h3>
                  <p className="text-muted-foreground text-sm mb-4">{error}</p>
                  <button
                    onClick={() => fetchWeather(city)}
                    className="px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    تلاش مجدد
                  </button>
                </motion.div>
              )}

              {data && !loading && !error && current && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                >
                  {/* Hero card */}
                  <section className="glass-card rounded-3xl p-6 sm:p-8">
                    <CurrentWeather
                      city={city}
                      current={current}
                      utcOffsetSeconds={utcOffsetSeconds}
                    />
                  </section>

                  {/* Details */}
                  <section>
                    <WeatherDetails
                      current={current}
                      today={daily}
                      utcOffsetSeconds={utcOffsetSeconds}
                    />
                  </section>

                  {/* Hourly */}
                  <section>
                    <HourlyForecast
                      hourly={hourly}
                      utcOffsetSeconds={utcOffsetSeconds}
                      currentTime={current.time}
                    />
                  </section>

                  {/* Daily */}
                  <section>
                    <DailyForecast
                      daily={daily}
                      utcOffsetSeconds={utcOffsetSeconds}
                    />
                  </section>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-5xl mx-auto text-center text-white/70 text-xs sm:text-sm">
            <p>
              داده‌ها توسط Open-Meteo ارائه می‌شود · ساخته شده با ❤ برای کاربران
              فارسی‌زبان
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
