"use client";

import { motion } from "framer-motion";
import { WeatherKind } from "@/lib/weather";

interface WeatherIconProps {
  kind: WeatherKind;
  isDay?: boolean;
  size?: number;
  className?: string;
}

export function WeatherIcon({
  kind,
  isDay = true,
  size = 96,
  className,
}: WeatherIconProps) {
  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative" }}
    >
      <WeatherSvg kind={kind} isDay={isDay} />
    </div>
  );
}

function WeatherSvg({ kind, isDay }: { kind: WeatherKind; isDay: boolean }) {
  switch (kind) {
    case "clear":
      return isDay ? <Sun /> : <Moon />;
    case "partly-cloudy":
      return isDay ? <PartlyCloudyDay /> : <PartlyCloudyNight />;
    case "cloudy":
      return <Cloudy />;
    case "overcast":
      return <Overcast />;
    case "fog":
      return <Fog />;
    case "drizzle":
      return <Drizzle />;
    case "rain":
      return <Rain />;
    case "heavy-rain":
      return <HeavyRain />;
    case "snow":
      return <Snow />;
    case "thunderstorm":
      return <Thunderstorm />;
    default:
      return <Cloudy />;
  }
}

/* ---------- Sun ---------- */
function Sun() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sun-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      <motion.circle
        cx="50"
        cy="50"
        r="38"
        fill="url(#sun-glow)"
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "center" }}
      />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50px 50px" }}
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <rect
              key={i}
              x="48.5"
              y="6"
              width="3"
              height="12"
              rx="1.5"
              fill="#fbbf24"
              transform={`rotate(${angle} 50 50)`}
            />
          );
        })}
      </motion.g>
      <circle cx="50" cy="50" r="20" fill="url(#sun-core)" />
    </svg>
  );
}

/* ---------- Moon ---------- */
function Moon() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="moon-core" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <motion.circle
        cx="50"
        cy="50"
        r="36"
        fill="url(#moon-glow)"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "center" }}
      />
      <path
        d="M 65 30 A 25 25 0 1 0 65 70 A 20 20 0 1 1 65 30 Z"
        fill="url(#moon-core)"
      />
      <circle cx="78" cy="25" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="22" cy="70" r="1" fill="#fff" opacity="0.6" />
      <circle cx="85" cy="55" r="1.2" fill="#fff" opacity="0.7" />
    </svg>
  );
}

/* ---------- Clouds ---------- */
function CloudShape({
  x = 0,
  y = 0,
  fill = "#cbd5e1",
  opacity = 1,
}: {
  x?: number;
  y?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <ellipse cx="35" cy="55" rx="18" ry="14" fill={fill} />
      <ellipse cx="55" cy="48" rx="22" ry="18" fill={fill} />
      <ellipse cx="72" cy="56" rx="16" ry="13" fill={fill} />
      <rect x="30" y="55" width="48" height="14" rx="7" fill={fill} />
    </g>
  );
}

function PartlyCloudyDay() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id="pcd-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
        <linearGradient id="pcd-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "32px 32px" }}
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <rect
              key={i}
              x="30.5"
              y="4"
              width="3"
              height="9"
              rx="1.5"
              fill="#fbbf24"
              transform={`rotate(${angle} 32 32)`}
            />
          );
        })}
      </motion.g>
      <circle cx="32" cy="32" r="14" fill="url(#pcd-sun)" />
      <motion.g
        animate={{ x: [0, 3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="22" y="32" fill="url(#pcd-cloud)" opacity={0.95} />
      </motion.g>
    </svg>
  );
}

function PartlyCloudyNight() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="pcn-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path
        d="M 48 18 A 16 16 0 1 0 48 50 A 13 13 0 1 1 48 18 Z"
        fill="#f1f5f9"
      />
      <motion.g
        animate={{ x: [0, 3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="22" y="34" fill="url(#pcn-cloud)" opacity={0.95} />
      </motion.g>
    </svg>
  );
}

function Cloudy() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="cld-1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="cld-2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="6" y="12" fill="url(#cld-2)" opacity={0.85} />
      </motion.g>
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="10" y="30" fill="url(#cld-1)" opacity={0.98} />
      </motion.g>
    </svg>
  );
}

function Overcast() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="ovc" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 3, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="4" y="10" fill="#94a3b8" opacity={0.7} />
      </motion.g>
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="8" y="34" fill="url(#ovc)" opacity={1} />
      </motion.g>
    </svg>
  );
}

function Fog() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="fog-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="10" y="18" fill="url(#fog-cld)" opacity={0.9} />
      </motion.g>
      {[58, 68, 78].map((y, i) => (
        <motion.line
          key={y}
          x1="14"
          y1={y}
          x2="86"
          y2={y}
          stroke="#cbd5e1"
          strokeWidth="4"
          strokeLinecap="round"
          opacity={0.7}
          animate={{ x: [-3, 3, -3] }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
    </svg>
  );
}

/* ---------- Rain ---------- */
function RainDrops({ count = 4, color = "#38bdf8" }: { count?: number; color?: string }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = 28 + (i * 44) / (count - 1 || 1);
        return (
          <motion.line
            key={i}
            x1={x}
            y1="72"
            x2={x - 3}
            y2="82"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: [0, 1, 0], y: [-20, 30, 30] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeIn",
            }}
          />
        );
      })}
    </>
  );
}

function Drizzle() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="drz-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="14" y="14" fill="url(#drz-cld)" />
      </motion.g>
      <RainDrops count={3} color="#7dd3fc" />
    </svg>
  );
}

function Rain() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="rain-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="14" y="10" fill="url(#rain-cld)" />
      </motion.g>
      <RainDrops count={4} color="#38bdf8" />
    </svg>
  );
}

function HeavyRain() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="hr-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="14" y="8" fill="url(#hr-cld)" />
      </motion.g>
      <RainDrops count={5} color="#0ea5e9" />
      <RainDrops count={5} color="#0284c7" />
    </svg>
  );
}

function Snow() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="snow-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="14" y="12" fill="url(#snow-cld)" />
      </motion.g>
      {[0, 1, 2, 3].map((i) => {
        const x = 30 + i * 13;
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: [0, 1, 1, 0], y: [-15, 30, 30] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeIn",
            }}
          >
            <text
              x={x}
              y="78"
              textAnchor="middle"
              fontSize="12"
              fill="#e0f2fe"
            >
              ❄
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

function Thunderstorm() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="ts-cld" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ x: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <CloudShape x="14" y="8" fill="url(#ts-cld)" />
      </motion.g>
      <motion.path
        d="M 52 58 L 44 74 L 52 74 L 46 90 L 60 70 L 52 70 L 58 58 Z"
        fill="#fbbf24"
        animate={{ opacity: [0.3, 1, 0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <RainDrops count={3} color="#7dd3fc" />
    </svg>
  );
}
