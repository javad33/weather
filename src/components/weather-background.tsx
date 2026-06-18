"use client";

import { useMemo } from "react";
import { WeatherKind } from "@/lib/weather";

interface WeatherBackgroundProps {
  kind: WeatherKind;
  isDay: boolean;
}

export function WeatherBackground({ kind, isDay }: WeatherBackgroundProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: 60 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 1.5 + Math.random() * 1.5,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.5,
      })),
    []
  );

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 50 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 6,
        size: 4 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.5 + Math.random() * 0.5,
      })),
    []
  );

  const clouds = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        top: 8 + i * 14 + Math.random() * 6,
        delay: -Math.random() * 60,
        duration: 50 + Math.random() * 40,
        scale: 0.6 + Math.random() * 0.8,
        opacity: 0.15 + Math.random() * 0.2,
      })),
    []
  );

  const showRain =
    kind === "rain" || kind === "heavy-rain" || kind === "drizzle" || kind === "thunderstorm";
  const showSnow = kind === "snow";
  const showClouds =
    kind === "partly-cloudy" ||
    kind === "cloudy" ||
    kind === "overcast" ||
    kind === "fog";
  const showThunder = kind === "thunderstorm";
  const showStars = !isDay && (kind === "clear" || kind === "partly-cloudy");

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Soft sun glow */}
      {isDay && (kind === "clear" || kind === "partly-cloudy") && (
        <div
          className="absolute rounded-full"
          style={{
            top: "-10%",
            right: "5%",
            width: "40vmax",
            height: "40vmax",
            background:
              "radial-gradient(circle, rgba(253,224,71,0.45) 0%, rgba(253,224,71,0) 70%)",
            filter: "blur(20px)",
          }}
        />
      )}

      {/* Stars at night */}
      {showStars &&
        Array.from({ length: 80 }).map((_, i) => {
          const top = Math.random() * 60;
          const left = Math.random() * 100;
          const size = Math.random() * 2 + 0.5;
          const delay = Math.random() * 3;
          return (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: 0.4 + Math.random() * 0.5,
                animation: `pulse-glow ${2 + Math.random() * 3}s ease-in-out ${delay}s infinite`,
              }}
            />
          );
        })}

      {/* Drifting clouds */}
      {showClouds &&
        clouds.map((c, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: `${c.top}%`,
              left: 0,
              transform: `scale(${c.scale})`,
              opacity: c.opacity,
              animation: `float-cloud ${c.duration}s linear ${c.delay}s infinite`,
            }}
          >
            <CloudBlob />
          </div>
        ))}

      {/* Rain */}
      {showRain &&
        particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: "-5%",
              width: `${p.size}px`,
              height: `${p.size * 6}px`,
              background: kind === "heavy-rain" ? "rgba(186,230,253,0.7)" : "rgba(186,230,253,0.55)",
              opacity: p.opacity,
              transform: "rotate(15deg)",
              animation: `rain-fall ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}

      {/* Snow */}
      {showSnow &&
        snowflakes.map((s, i) => (
          <div
            key={i}
            className="absolute text-white"
            style={{
              left: `${s.left}%`,
              top: "-5%",
              fontSize: `${s.size}px`,
              opacity: s.opacity,
              // @ts-expect-error custom prop
              "--drift": `${s.drift}px`,
              animation: `snow-fall ${s.duration}s linear ${s.delay}s infinite`,
            }}
          >
            ❄
          </div>
        ))}

      {/* Thunder flash */}
      {showThunder && (
        <div
          className="absolute inset-0 bg-white"
          style={{
            opacity: 0,
            animation: "pulse-glow 6s ease-in-out 1s infinite",
          }}
        />
      )}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, transparent 40%, rgba(0,0,0,0.25) 100%)",
        }}
      />
    </div>
  );
}

function CloudBlob() {
  return (
    <svg width="200" height="80" viewBox="0 0 200 80">
      <ellipse cx="50" cy="50" rx="36" ry="28" fill="white" />
      <ellipse cx="95" cy="38" rx="44" ry="36" fill="white" />
      <ellipse cx="140" cy="48" rx="34" ry="28" fill="white" />
      <rect x="40" y="48" width="110" height="28" rx="14" fill="white" />
    </svg>
  );
}
