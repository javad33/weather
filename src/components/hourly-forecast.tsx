"use client";

import { motion } from "framer-motion";
import { WeatherIcon } from "@/components/weather-icon";
import {
  getWeatherInfo,
  toPersianDigits,
  formatHour,
} from "@/lib/weather";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HourlyForecastProps {
  hourly: any;
  utcOffsetSeconds: number;
  currentTime: string;
}

export function HourlyForecast({
  hourly,
  utcOffsetSeconds,
  currentTime,
}: HourlyForecastProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!hourly?.time?.length) return null;

  // Find the index of the current hour, show next 24h
  const currentMs = new Date(currentTime).getTime();
  let startIdx = hourly.time.findIndex(
    (t: string) => new Date(t).getTime() >= currentMs - 3600 * 1000
  );
  if (startIdx < 0) startIdx = 0;

  const endIdx = Math.min(startIdx + 24, hourly.time.length);
  const times = hourly.time.slice(startIdx, endIdx);
  const temps = hourly.temperature_2m.slice(startIdx, endIdx);
  const codes = hourly.weather_code.slice(startIdx, endIdx);
  const isDays = hourly.is_day.slice(startIdx, endIdx);
  const precipProbs = (hourly.precipitation_probability ?? []).slice(
    startIdx,
    endIdx
  );

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 280;
    // In RTL, scrollLeft behaves inversely in some browsers; use scrollBy
    scrollRef.current.scrollBy({
      left: dir === "left" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="glass-card rounded-3xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-lg font-semibold">پیش‌بینی ۲۴ ساعت آینده</h3>
        <div className="hidden sm:flex items-center gap-1">
          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-muted/60 hover:bg-muted transition-colors"
            aria-label="بعدی"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-muted/60 hover:bg-muted transition-colors"
            aria-label="قبلی"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto custom-scroll pb-2 snap-x"
        dir="ltr"
      >
        {times.map((time: string, i: number) => {
          const info = getWeatherInfo(codes[i]);
          const isDay = isDays[i] === 1;
          const date = new Date(time);
          const isNow = i === 0;
          const precip = precipProbs[i];

          return (
            <motion.div
              key={time}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.02 }}
              className={`shrink-0 w-[88px] sm:w-24 snap-start flex flex-col items-center gap-2 rounded-2xl py-3 px-2 transition-colors ${
                isNow ? "bg-primary/15 ring-1 ring-primary/30" : "hover:bg-muted/40"
              }`}
            >
              <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                {isNow ? "اکنون" : formatHour(date)}
              </span>
              <WeatherIcon kind={info.kind} isDay={isDay} size={44} />
              <span className="text-base sm:text-lg font-semibold tnum">
                {toPersianDigits(Math.round(temps[i]))}°
              </span>
              {precip != null && precip > 0 ? (
                <span className="text-[10px] text-sky-600 dark:text-sky-400 flex items-center gap-0.5 tnum">
                  <span className="text-sky-500">💧</span>
                  {toPersianDigits(precip)}٪
                </span>
              ) : (
                <span className="text-[10px] text-transparent select-none">·</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
