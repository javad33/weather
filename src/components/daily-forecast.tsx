"use client";

import { motion } from "framer-motion";
import { WeatherIcon } from "@/components/weather-icon";
import {
  getWeatherInfo,
  toPersianDigits,
  formatJalaliWeekday,
} from "@/lib/weather";
import { Droplets, Wind } from "lucide-react";

interface DailyForecastProps {
  daily: any;
  utcOffsetSeconds: number;
}

export function DailyForecast({ daily }: DailyForecastProps) {
  if (!daily?.time?.length) return null;

  const times = daily.time;
  const maxes = daily.temperature_2m_max;
  const mins = daily.temperature_2m_min;
  const codes = daily.weather_code;
  const precipProbs = daily.precipitation_probability_max ?? [];
  const windMaxes = daily.wind_speed_10m_max ?? [];

  // Compute global min/max for the week for the bar
  const weekMin = Math.min(...mins);
  const weekMax = Math.max(...maxes);
  const range = Math.max(weekMax - weekMin, 1);

  return (
    <div className="glass-card rounded-3xl p-4 sm:p-6">
      <h3 className="text-base sm:text-lg font-semibold mb-4">
        پیش‌بینی ۷ روز آینده
      </h3>
      <div className="flex flex-col">
        {times.map((time: string, i: number) => {
          const info = getWeatherInfo(codes[i]);
          const date = new Date(time);
          const isToday = i === 0;
          const dayName = isToday ? "امروز" : formatJalaliWeekday(date);

          const min = mins[i];
          const max = maxes[i];
          // Position the day's range within the week's range
          const leftPct = ((min - weekMin) / range) * 100;
          const widthPct = ((max - min) / range) * 100;

          return (
            <motion.div
              key={time}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={`grid grid-cols-[64px_44px_1fr_auto] sm:grid-cols-[88px_52px_1fr_auto] items-center gap-2 sm:gap-4 py-3 border-b border-border/50 last:border-0 ${
                isToday ? "bg-primary/5 rounded-xl px-2" : ""
              }`}
            >
              {/* Day */}
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-medium">
                  {dayName}
                </span>
                {precipProbs[i] > 0 && (
                  <span className="text-[10px] text-sky-600 dark:text-sky-400 flex items-center gap-0.5 tnum">
                    <Droplets className="w-2.5 h-2.5" />
                    {toPersianDigits(precipProbs[i])}٪
                  </span>
                )}
              </div>

              {/* Icon */}
              <div className="flex justify-center">
                <WeatherIcon kind={info.kind} isDay size={36} />
              </div>

              {/* Temp range bar */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm sm:text-base text-muted-foreground tnum w-8 text-left">
                  {toPersianDigits(Math.round(min))}°
                </span>
                <div className="relative flex-1 h-1.5 rounded-full bg-muted/60 overflow-hidden">
                  <div
                    className="absolute h-full rounded-full"
                    style={{
                      right: `${leftPct}%`,
                      width: `${Math.max(widthPct, 8)}%`,
                      background:
                        "linear-gradient(90deg, #38bdf8 0%, #fbbf24 50%, #f97316 100%)",
                    }}
                  />
                </div>
                <span className="text-sm sm:text-base font-semibold tnum w-8">
                  {toPersianDigits(Math.round(max))}°
                </span>
              </div>

              {/* Wind */}
              <div className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground tnum w-16 justify-end">
                <Wind className="w-3 h-3" />
                {toPersianDigits(Math.round(windMaxes[i] ?? 0))}
              </div>
              <div className="sm:hidden w-0" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
