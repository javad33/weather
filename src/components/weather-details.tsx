"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  Wind,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
  Compass,
  CloudRain,
  Eye,
} from "lucide-react";
import {
  toPersianDigits,
  getWindDirection,
  getUvInfo,
  formatTime,
} from "@/lib/weather";

interface WeatherDetailsProps {
  current: any;
  today: any;
  utcOffsetSeconds: number;
}

export function WeatherDetails({
  current,
  today,
  utcOffsetSeconds,
}: WeatherDetailsProps) {
  const uv = today?.uv_index_max?.[0] ?? 0;
  const uvInfo = getUvInfo(uv);

  const sunrise = today?.sunrise?.[0];
  const sunset = today?.sunset?.[0];

  const items = [
    {
      icon: <Gauge className="w-5 h-5" />,
      label: "فشار هوا",
      value: `${toPersianDigits(Math.round(current.pressure_msl))}`,
      unit: "hPa",
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: "رطوبت نسبی",
      value: `${toPersianDigits(current.relative_humidity_2m)}`,
      unit: "٪",
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: "سرعت باد",
      value: `${toPersianDigits(Math.round(current.wind_speed_10m))}`,
      unit: "km/h",
    },
    {
      icon: <Compass className="w-5 h-5" />,
      label: "جهت باد",
      value: getWindDirection(current.wind_direction_10m),
      unit: "",
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: "وزش باد",
      value: `${toPersianDigits(Math.round(current.wind_gusts_10m))}`,
      unit: "km/h",
    },
    {
      icon: <CloudRain className="w-5 h-5" />,
      label: "بارش",
      value: `${toPersianDigits(current.precipitation ?? 0)}`,
      unit: "mm",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: "پوشش ابر",
      value: `${toPersianDigits(current.cloud_cover)}`,
      unit: "٪",
    },
    {
      icon: <Sun className="w-5 h-5" />,
      label: "شاخص UV",
      value: `${toPersianDigits(uv.toFixed(1))}`,
      unit: uvInfo.label,
      valueClass: uvInfo.color,
    },
  ];

  const sunItems = [
    {
      icon: <Sunrise className="w-5 h-5" />,
      label: "طلوع",
      value: sunrise ? formatTime(toLocalDate(sunrise, utcOffsetSeconds)) : "—",
    },
    {
      icon: <Sunset className="w-5 h-5" />,
      label: "غروب",
      value: sunset ? formatTime(toLocalDate(sunset, utcOffsetSeconds)) : "—",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.04 }}
          className="glass-card rounded-2xl p-4 flex flex-col gap-2"
        >
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-primary">{item.icon}</span>
            <span className="text-xs sm:text-sm">{item.label}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`text-xl sm:text-2xl font-semibold tnum ${
                item.valueClass ?? "text-foreground"
              }`}
            >
              {item.value}
            </span>
            {item.unit && (
              <span className="text-xs text-muted-foreground">{item.unit}</span>
            )}
          </div>
        </motion.div>
      ))}

      {sunItems.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: (items.length + i) * 0.04 }}
          className="glass-card rounded-2xl p-4 flex flex-col gap-2"
        >
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-amber-500">{item.icon}</span>
            <span className="text-xs sm:text-sm">{item.label}</span>
          </div>
          <div className="text-xl sm:text-2xl font-semibold tnum text-foreground">
            {item.value}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function toLocalDate(iso: string, utcOffsetSeconds: number): Date {
  // Open-Meteo returns local-time strings already adjusted to timezone.
  // Treat them as wall-clock time; we just need a Date for formatting.
  const d = new Date(iso);
  if (isNaN(d.getTime())) return new Date();
  return d;
}
