import React from "react";
import { Box } from "@mui/material";

export default function WeatherIcon({ code = "01d", condition = "Clear", size = 56, desc = "" }) {
  const isNight = code.endsWith("n");
  const baseCode = code.slice(0, 2);

  // Return corresponding SVG graphic based on OpenWeather icon code
  const renderSvg = () => {
    switch (baseCode) {
      case "01": // Clear sky
        if (isNight) {
          return (
            <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#eab308" />
                </linearGradient>
                <filter id="moonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <path
                d="M44 32C44 42.49 35.49 51 25 51C20.67 51 16.71 49.55 13.54 47.11C15.86 48.33 18.5 49.03 21.3 49.03C32.35 49.03 41.3 40.08 41.3 29.03C41.3 21.94 37.62 15.72 32.08 12.16C39.06 14.86 44 21.84 44 32Z"
                fill="url(#moonGrad)"
                filter="url(#moonGlow)"
              />
              <circle cx="48" cy="18" r="1.5" fill="#fef08a" opacity="0.8" />
              <circle cx="52" cy="28" r="1" fill="#fef08a" opacity="0.6" />
              <circle cx="44" cy="40" r="1" fill="#fef08a" opacity="0.5" />
            </svg>
          );
        }
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <filter id="sunGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Glowing rays */}
            <g stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
              <line x1="32" y1="8" x2="32" y2="14" />
              <line x1="32" y1="50" x2="32" y2="56" />
              <line x1="8" y1="32" x2="14" y2="32" />
              <line x1="50" y1="32" x2="56" y2="32" />
              <line x1="15" y1="15" x2="19.5" y2="19.5" />
              <line x1="44.5" y1="44.5" x2="49" y2="49" />
              <line x1="15" y1="49" x2="19.5" y2="44.5" />
              <line x1="44.5" y1="19.5" x2="49" y2="15" />
            </g>
            <circle cx="32" cy="32" r="14" fill="url(#sunGrad)" filter="url(#sunGlow)" />
          </svg>
        );

      case "02": // Few clouds
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="sunFew" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            {/* Sun in background */}
            <circle cx="24" cy="24" r="11" fill="url(#sunFew)" />
            {/* Cloud in foreground */}
            <path
              d="M48 44H20C15.58 44 12 40.42 12 36C12 32.06 14.85 28.78 18.63 28.11C19.98 21.75 25.64 17 32.5 17C40.16 17 46.47 22.84 47.1 30.34C50.45 31.06 53 34.02 53 37.5C53 41.09 50.76 44 48 44Z"
              fill="url(#cloudGrad)"
              filter="drop-shadow(0 4px 6px rgba(0,0,0,0.3))"
            />
          </svg>
        );

      case "03": // Scattered clouds
      case "04": // Broken / Overcast clouds
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="backCloud" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="frontCloud" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
            {/* Back darker cloud */}
            <path
              d="M48 34H26C22.69 34 20 31.31 20 28C20 25.04 22.14 22.59 24.97 22.08C25.99 17.31 30.23 13.75 35.38 13.75C41.12 13.75 45.85 18.13 46.33 23.75C48.84 24.3 50.75 26.51 50.75 29.13C50.75 31.82 49.52 34 48 34Z"
              fill="url(#backCloud)"
              opacity="0.8"
            />
            {/* Front main cloud */}
            <path
              d="M44 46H18C13.58 46 10 42.42 10 38C10 34.06 12.85 30.78 16.63 30.11C17.98 23.75 23.64 19 30.5 19C38.16 19 44.47 24.84 45.1 32.34C48.45 33.06 51 36.02 51 39.5C51 43.09 47.91 46 44 46Z"
              fill="url(#frontCloud)"
              filter="drop-shadow(0 4px 8px rgba(0,0,0,0.35))"
            />
          </svg>
        );

      case "09": // Shower rain
      case "10": // Rain
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="rainCloud" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
            </defs>
            <path
              d="M44 38H18C13.58 38 10 34.42 10 30C10 26.06 12.85 22.78 16.63 22.11C17.98 15.75 23.64 11 30.5 11C38.16 11 44.47 16.84 45.1 24.34C48.45 25.06 51 28.02 51 31.5C51 35.09 47.91 38 44 38Z"
              fill="url(#rainCloud)"
            />
            {/* Raindrops */}
            <g stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round">
              <line x1="20" y1="43" x2="17" y2="52" />
              <line x1="28" y1="43" x2="25" y2="52" />
              <line x1="36" y1="43" x2="33" y2="52" />
              <line x1="44" y1="43" x2="41" y2="52" />
            </g>
          </svg>
        );

      case "11": // Thunderstorm
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="stormCloud" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
            </defs>
            <path
              d="M44 36H18C13.58 36 10 32.42 10 28C10 24.06 12.85 20.78 16.63 20.11C17.98 13.75 23.64 9 30.5 9C38.16 9 44.47 14.84 45.1 22.34C48.45 23.06 51 26.02 51 29.5C51 33.09 47.91 36 44 36Z"
              fill="url(#stormCloud)"
            />
            {/* Lightning bolt */}
            <polygon
              points="33,34 26,45 32,45 28,57 40,43 33,43"
              fill="url(#boltGrad)"
              filter="drop-shadow(0 0 6px #facc15)"
            />
          </svg>
        );

      case "13": // Snow
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="snowCloud" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
            <path
              d="M44 38H18C13.58 38 10 34.42 10 30C10 26.06 12.85 22.78 16.63 22.11C17.98 15.75 23.64 11 30.5 11C38.16 11 44.47 16.84 45.1 24.34C48.45 25.06 51 28.02 51 31.5C51 35.09 47.91 38 44 38Z"
              fill="url(#snowCloud)"
            />
            {/* Snowflakes */}
            <g fill="#e0f2fe">
              <circle cx="20" cy="46" r="2" />
              <circle cx="28" cy="51" r="2.2" />
              <circle cx="36" cy="45" r="2" />
              <circle cx="44" cy="50" r="2.2" />
            </g>
          </svg>
        );

      case "50": // Mist / Fog
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <g stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" opacity="0.85">
              <line x1="16" y1="24" x2="48" y2="24" />
              <line x1="12" y1="32" x2="52" y2="32" />
              <line x1="18" y1="40" x2="46" y2="40" />
              <line x1="22" y1="48" x2="42" y2="48" />
            </g>
          </svg>
        );

      default:
        // Generic fallback cloud
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <path
              d="M44 42H18C13.58 42 10 38.42 10 34C10 30.06 12.85 26.78 16.63 26.11C17.98 19.75 23.64 15 30.5 15C38.16 15 44.47 20.84 45.1 28.34C48.45 29.06 51 32.02 51 35.5C51 39.09 47.91 42 44 42Z"
              fill="#cbd5e1"
            />
          </svg>
        );
    }
  };

  return (
    <Box
      title={desc || condition}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
      }}
    >
      {renderSvg()}
    </Box>
  );
}

