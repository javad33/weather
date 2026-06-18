"use client";

import { motion } from "framer-motion";
import { MapPin, Droplets, Wind, Eye } from "lucide-react";
import { WeatherIcon } from "@/components/weather-icon";
import {
  getWeatherInfo,
  toPersianDigits,
  formatJalaliDate,
} from "@/lib/weather";
import { CityResult } from "@/components/city-search";

interface CurrentWeatherProps {
  city: CityResult;
  current: any;
  utcOffsetSeconds: number;
}

export function CurrentWeather({
  city,
  current,
  utcOffsetSeconds,
}: CurrentWeatherProps) {
  const info = getWeatherInfo(current.weather_code);
  const isDay = current.is_day === 1;

  const now = new Date();
  const local = new Date(now.getTime() + utcOffsetSeconds * 1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-white"
    >
      {/* City + date */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-white/80 shrink-0" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
              {city.name}
            </h1>
            <p className="text-sm sm:text-base text-white/70">
              {[city.admin1, city.country].filter(Boolean).join("، ")}
            </p>
          </div>
        </div>
        <div className="text-sm sm:text-base text-white/80 text-left">
          {formatJalaliDate(local)}
        </div>
      </div>

      {/* Big temp + icon */}
      <div className="mt-6 flex items-center justify-center gap-4 sm:gap-8 flex-wrap">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <WeatherIcon kind={info.kind} isDay={isDay} size={140} />
        </motion.div>

        <div className="flex flex-col items-center">
          <div className="flex items-start">
            <span className="text-7xl sm:text-8xl font-extralight tracking-tighter tnum">
              {toPersianDigits(Math.round(current.temperature_2m))}
            </span>
            <span className="text-3xl sm:text-4xl font-light mt-2">°</span>
          </div>
          <div className="text-lg sm:text-xl font-medium text-white/90 -mt-2">
            {info.label}
          </div>
          <div className="text-sm text-white/70 mt-1">
            دمای محسوس{" "}
            {toPersianDigits(Math.round(current.apparent_temperature))}°
          </div>
        </div>
      </div>

      {/* Quick chips */}
      <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
        <Chip icon={<Droplets className="w-4 h-4" />} label="رطوبت" value={`${toPersianDigits(current.relative_humidity_2m)}٪`} />
        <Chip icon={<Wind className="w-4 h-4" />} label="باد" value={`${toPersianDigits(Math.round(current.wind_speed_10m))} km/h`} />
        <Chip icon={<Eye className="w-4 h-4" />} label="ابر" value={`${toPersianDigits(current.cloud_cover)}٪`} />
      </div>
    </motion.div>
  );
}

function Chip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sm">
      <span className="text-white/80">{icon}</span>
      <span className="text-white/70">{label}:</span>
      <span className="font-medium tnum">{value}</span>
    </div>
  );
}
