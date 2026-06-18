"use client";

import { useEffect, useRef, useState } from "react";
import { Search, MapPin, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CityResult {
  id: number;
  name: string;
  country: string;
  countryCode: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

interface CitySearchProps {
  onSelect: (city: CityResult) => void;
  className?: string;
}

export function CitySearch({ onSelect, className }: CitySearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CityResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/weather/search?q=${encodeURIComponent(query.trim())}`
        );
        const data = await res.json();
        setResults(data.results ?? []);
        setOpen(true);
        setActiveIndex(-1);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(city: CityResult) {
    onSelect(city);
    setQuery(`${city.name}${city.admin1 ? `, ${city.admin1}` : ""}`);
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="نام شهر را جستجو کنید… (مثلاً تهران)"
          className="w-full h-14 pr-12 pl-12 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 text-white placeholder:text-white/60 text-base outline-none focus:bg-white/20 focus:border-white/40 transition-all shadow-lg"
          aria-label="جستجوی شهر"
        />
        {loading && (
          <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70 animate-spin" />
        )}
        {!loading && query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60 hover:text-white transition-colors"
            aria-label="پاک کردن"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 top-full mt-2 w-full rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/30 shadow-2xl overflow-hidden"
          >
            <ul className="max-h-80 overflow-y-auto custom-scroll">
              {results.map((city, i) => (
                <li key={`${city.id}-${i}`}>
                  <button
                    onClick={() => handleSelect(city)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-right transition-colors",
                      activeIndex === i
                        ? "bg-primary/10"
                        : "hover:bg-primary/5"
                    )}
                  >
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground truncate">
                        {city.name}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {[city.admin1, city.country]
                          .filter(Boolean)
                          .join("، ")}
                      </div>
                    </div>
                    {city.countryCode && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground shrink-0">
                        {city.countryCode}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
