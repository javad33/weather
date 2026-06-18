// WMO Weather interpretation codes mapped to Persian
// Reference: https://open-meteo.com/en/docs

export type WeatherKind =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "overcast"
  | "fog"
  | "drizzle"
  | "rain"
  | "heavy-rain"
  | "snow"
  | "thunderstorm";

export interface WeatherInfo {
  label: string;
  kind: WeatherKind;
}

export function getWeatherInfo(code: number): WeatherInfo {
  const map: Record<number, WeatherInfo> = {
    0: { label: "آفتابی", kind: "clear" },
    1: { label: "نیمه‌آفتابی", kind: "partly-cloudy" },
    2: { label: "نیمه‌ابری", kind: "partly-cloudy" },
    3: { label: "ابری", kind: "overcast" },
    45: { label: "مه‌آلود", kind: "fog" },
    48: { label: "مه یخ‌زده", kind: "fog" },
    51: { label: "نم‌نمک سبک", kind: "drizzle" },
    53: { label: "نم‌نمک", kind: "drizzle" },
    55: { label: "نم‌نمک شدید", kind: "drizzle" },
    56: { label: "نم‌نمک یخ‌زده", kind: "drizzle" },
    57: { label: "نم‌نمک یخ‌زده شدید", kind: "drizzle" },
    61: { label: "باران سبک", kind: "rain" },
    63: { label: "باران", kind: "rain" },
    65: { label: "باران شدید", kind: "heavy-rain" },
    66: { label: "باران یخ‌زده", kind: "rain" },
    67: { label: "باران یخ‌زده شدید", kind: "rain" },
    71: { label: "برف سبک", kind: "snow" },
    73: { label: "برف", kind: "snow" },
    75: { label: "برف شدید", kind: "snow" },
    77: { label: "دانه‌های برف", kind: "snow" },
    80: { label: "رگبار باران", kind: "rain" },
    81: { label: "رگبار شدید باران", kind: "rain" },
    82: { label: "رگبار بسیار شدید", kind: "heavy-rain" },
    85: { label: "رگبار برف", kind: "snow" },
    86: { label: "رگبار شدید برف", kind: "snow" },
    95: { label: "رعد و برق", kind: "thunderstorm" },
    96: { label: "رعد و برق با تگرگ", kind: "thunderstorm" },
    99: { label: "رعد و برق شدید با تگرگ", kind: "thunderstorm" },
  };
  return map[code] ?? { label: "نامشخص", kind: "cloudy" };
}

// Gradient backgrounds based on weather kind + day/night
export function getWeatherGradient(kind: WeatherKind, isDay: boolean): string {
  if (!isDay) {
    switch (kind) {
      case "clear":
      case "partly-cloudy":
        return "from-indigo-950 via-slate-900 to-slate-950";
      case "rain":
      case "heavy-rain":
      case "drizzle":
      case "thunderstorm":
        return "from-slate-900 via-slate-950 to-indigo-950";
      case "snow":
        return "from-slate-800 via-slate-900 to-blue-950";
      default:
        return "from-slate-900 via-slate-950 to-slate-900";
    }
  }
  switch (kind) {
    case "clear":
      return "from-sky-400 via-sky-500 to-blue-600";
    case "partly-cloudy":
      return "from-sky-400 via-blue-400 to-blue-500";
    case "cloudy":
      return "from-slate-400 via-slate-500 to-slate-600";
    case "overcast":
      return "from-slate-500 via-slate-600 to-slate-700";
    case "fog":
      return "from-slate-400 via-slate-500 to-slate-600";
    case "drizzle":
      return "from-sky-500 via-slate-500 to-slate-600";
    case "rain":
      return "from-slate-500 via-slate-600 to-slate-700";
    case "heavy-rain":
      return "from-slate-600 via-slate-700 to-slate-800";
    case "snow":
      return "from-slate-300 via-slate-400 to-slate-500";
    case "thunderstorm":
      return "from-slate-700 via-slate-800 to-slate-900";
    default:
      return "from-sky-400 via-blue-500 to-blue-600";
  }
}

// Persian digit conversion
const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toPersianDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => faDigits[Number(d)]);
}

// Format Jalali (Persian) date
export function formatJalaliDate(
  date: Date,
  options: Intl.DateTimeFormatOptions = {}
): string {
  const fmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
  return fmt.format(date);
}

export function formatJalaliShort(date: Date): string {
  const fmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "short",
    month: "long",
    day: "numeric",
  });
  return fmt.format(date);
}

export function formatJalaliWeekday(date: Date): string {
  const fmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
  });
  return fmt.format(date);
}

export function formatTime(date: Date): string {
  const fmt = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return fmt.format(date);
}

export function formatHour(date: Date): string {
  const fmt = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    hour12: false,
  });
  return fmt.format(date);
}

// UV index description
export function getUvInfo(uv: number): { label: string; color: string } {
  if (uv < 3) return { label: "کم", color: "text-green-400" };
  if (uv < 6) return { label: "متوسط", color: "text-yellow-400" };
  if (uv < 8) return { label: "زیاد", color: "text-orange-400" };
  if (uv < 11) return { label: "بسیار زیاد", color: "text-red-400" };
  return { label: "خطرناک", color: "text-purple-400" };
}

// Wind direction in Persian
export function getWindDirection(deg: number): string {
  const dirs = [
    "شمال",
    "شمال شرق",
    "شرق",
    "جنوب شرق",
    "جنوب",
    "جنوب غرب",
    "غرب",
    "شمال غرب",
  ];
  const idx = Math.round(deg / 45) % 8;
  return dirs[idx];
}

// Air quality based on PM2.5 (μg/m³)
export function getAirQualityLabel(pm: number): { label: string; color: string } {
  if (pm <= 12) return { label: "عالی", color: "text-green-400" };
  if (pm <= 35) return { label: "خوب", color: "text-lime-400" };
  if (pm <= 55) return { label: "متوسط", color: "text-yellow-400" };
  if (pm <= 150) return { label: "ناسالم", color: "text-orange-400" };
  return { label: "خطرناک", color: "text-red-400" };
}
