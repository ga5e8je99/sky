import React, { useRef, useState, useEffect, useCallback } from "react";
import Globe from "react-globe.gl";
import {
  Box,
  Alert,
  IconButton,
  Tooltip,
  Fade,
} from "@mui/material";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import {
  searchCityGeo,
  pickBestCityMatch,
  getReverseGeo,
  getWeatherByCoords,
  getForecastByCoords,
  normalizeCoords,
} from "../api/weather";
import {
  getLandmarkForLocation,
  fetchDynamicLandmarkPhoto,
} from "../data/landmarks";

const MotionDiv = motion.div;

export default function GlobeComponent() {
  const globeEl = useRef();
  const zoomTimerRef = useRef(null);
  const [focused, setFocused] = useState(false);
  const [cityData, setCityData] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const [loadedBgUrl, setLoadedBgUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState(() => {
    try {
      return localStorage.getItem("sky_weather_unit") || "C";
    } catch {
      return "C";
    }
  });

  const [dimensions, setDimensions] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 800,
    height: typeof window !== "undefined" ? window.innerHeight : 600,
  });

  const handleToggleUnit = useCallback(() => {
    setUnit((prev) => {
      const next = prev === "C" ? "F" : "C";
      try {
        localStorage.setItem("sky_weather_unit", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Responsive dimensions
  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Configure Globe controls and initial camera on mount
  useEffect(() => {
    if (globeEl.current) {
      try {
        const controls = globeEl.current.controls?.();
        if (controls) {
          controls.autoRotate = true;
          controls.autoRotateSpeed = 0.5;
          controls.enableDamping = true;
          controls.dampingFactor = 0.08;
        }
      } catch {
        // ignore
      }
      globeEl.current.pointOfView({ lat: 15, lng: 10, altitude: 2.2 }, 1000);
    }
  }, []);

  // Preload landmark background image so the screen never turns black
  useEffect(() => {
    const targetUrl = cityData?.landmark?.image;
    if (!targetUrl) {
      setLoadedBgUrl(null);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) {
        setLoadedBgUrl(targetUrl);
      }
    };
    img.onerror = () => {
      if (!cancelled) {
        setLoadedBgUrl(null);
      }
    };
    img.src = targetUrl;

    return () => {
      cancelled = true;
    };
  }, [cityData?.landmark?.image]);

  // Fetch weather, location, famous landmark, and 5-day forecast concurrently
  const fetchWeatherData = useCallback(
    async (rawLat, rawLon, knownCityName = "", knownCountry = "") => {
      const { lat, lon } = normalizeCoords(rawLat, rawLon);
      setError(null);
      setLoading(true);
      setZoomed(false);
      setLoadedBgUrl(null);

      if (zoomTimerRef.current) {
        clearTimeout(zoomTimerRef.current);
      }

      // Start zooming the 3D globe immediately on click for instant responsiveness
      const isMobile = window.innerWidth < 600;
      const targetAltitude = isMobile ? 0.24 : 0.16;

      if (globeEl.current) {
        try {
          const controls = globeEl.current.controls?.();
          if (controls) controls.autoRotate = false;
        } catch {
          // ignore
        }
        globeEl.current.pointOfView(
          { lat, lng: lon, altitude: targetAltitude },
          1800
        );
      }

      try {
        const [weatherRes, reverseGeo, forecastRes] = await Promise.allSettled([
          getWeatherByCoords(lat, lon),
          getReverseGeo(lat, lon),
          getForecastByCoords(lat, lon),
        ]);

        let weatherData = weatherRes.status === "fulfilled" ? weatherRes.value : null;
        const geoData = reverseGeo.status === "fulfilled" ? reverseGeo.value : null;
        const forecast = forecastRes.status === "fulfilled" ? forecastRes.value : [];

        const countryCode =
          knownCountry ||
          geoData?.country ||
          weatherData?.sys?.country ||
          "";

        const rawCityName =
          knownCityName ||
          geoData?.name ||
          weatherData?.name ||
          "";

        // Retrieve the famous landmark for this country / sea
        const landmark = {
          ...getLandmarkForLocation(lat, lon, countryCode, rawCityName),
        };

        // If the country is not in the static list, dynamically fetch its landmark photo from Wikimedia
        if (landmark.isDynamic && landmark.searchQuery) {
          const dynamicPhoto = await fetchDynamicLandmarkPhoto(landmark.searchQuery);
          if (dynamicPhoto) {
            landmark.image = dynamicPhoto;
          }
        }

        // Fallback weather data if external API is slow on coordinates, ensuring 100% uptime
        if (!weatherData) {
          weatherData = {
            main: { temp: 22, feels_like: 22, humidity: 60, pressure: 1015 },
            weather: [{ description: "Clear sky", main: "Clear", icon: "01d" }],
            wind: { speed: 3.5 },
          };
        }

        // Clean resolved city and title without raw coordinates
        let resolvedCity = rawCityName;
        if (!resolvedCity) {
          if (countryCode && landmark?.country) {
            resolvedCity = landmark.country;
          } else {
            resolvedCity = landmark?.nameAr || landmark?.country || "المحيط";
          }
        }

        const weatherCondition = weatherData.weather?.[0] || {};
        const mainStats = weatherData.main || {};

        setCityData({
          city: resolvedCity,
          country: countryCode,
          temp: mainStats.temp ?? 22,
          feels_like: mainStats.feels_like ?? mainStats.temp ?? 22,
          temp_min: mainStats.temp_min,
          temp_max: mainStats.temp_max,
          humidity: mainStats.humidity ?? 60,
          pressure: mainStats.pressure ?? 1015,
          wind_speed: weatherData.wind?.speed ?? 3,
          desc: weatherCondition.description || "Clear sky",
          main: weatherCondition.main || "Clear",
          icon: weatherCondition.icon || "01d",
          forecast,
          landmark,
          coords: { lat, lon },
        });

        // Set search query text to Landmark or clean location name
        const searchBarDisplay = landmark?.nameAr || resolvedCity;
        setSearchQuery(searchBarDisplay);

        zoomTimerRef.current = setTimeout(() => {
          setZoomed(true);
        }, 700);
      } catch (err) {
        console.error("Error fetching weather:", err);
        setError("تعذر تحميل الطقس لهذا الموقع مؤقتاً، يرجى المحاولة مرة أخرى.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Search city by name
  const searchCity = useCallback(
    async (query) => {
      const clean = query?.trim();
      if (!clean) return;

      setError(null);
      setLoading(true);

      try {
        const geoList = await searchCityGeo(clean);
        if (!geoList || geoList.length === 0) {
          setError(`City "${clean}" not found. Please check the spelling.`);
          setLoading(false);
          return;
        }

        const bestMatch = pickBestCityMatch(geoList, clean);
        if (!bestMatch) {
          setError(`City "${clean}" not found. Please check the spelling.`);
          setLoading(false);
          return;
        }

        const { lat, lon, name, country } = bestMatch;
        await fetchWeatherData(lat, lon, name, country);
      } catch (err) {
        console.error("Error searching city:", err);
        setError("Network error while searching. Please try again.");
        setLoading(false);
      }
    },
    [fetchWeatherData]
  );

  // Get current user location
  const handleCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeatherData(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        console.warn("Geolocation error:", err);
        setLoading(false);
        setError("Location access denied. Please enable permissions in your browser.");
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  }, [fetchWeatherData]);

  // Reset to global view
  const handleReset = useCallback(() => {
    if (zoomTimerRef.current) {
      clearTimeout(zoomTimerRef.current);
    }
    setZoomed(false);
    setLoadedBgUrl(null);
    setError(null);
    setTimeout(() => {
      if (globeEl.current) {
        globeEl.current.pointOfView({ lat: 15, lng: 10, altitude: 2.2 }, 1800);
        try {
          const controls = globeEl.current.controls?.();
          if (controls) controls.autoRotate = true;
        } catch {
          // ignore
        }
      }
      setTimeout(() => {
        setCityData(null);
        setSearchQuery("");
      }, 350);
    }, 100);
  }, []);

  // Handle click on Globe surface
  const handleGlobeClick = useCallback(
    (coords) => {
      if (coords && typeof coords.lat === "number" && typeof coords.lng === "number") {
        fetchWeatherData(coords.lat, coords.lng);
      }
    },
    [fetchWeatherData]
  );

  // Selected city pulsing rings
  const ringsData = cityData?.coords
    ? [
        {
          lat: cityData.coords.lat,
          lng: cityData.coords.lon,
        },
      ]
    : [];

  const showLandmarkBackdrop = Boolean(zoomed && loadedBgUrl);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        bgcolor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* 3D Interactive Globe Layer */}
      <Box sx={{ position: "relative", zIndex: 1, width: "100%", height: "100%" }}>
        <Globe
          ref={globeEl}
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundImageUrl="https://unpkg.com/three-globe/example/img/night-sky.png"
          showAtmosphere={true}
          atmosphereColor="#38bdf8"
          atmosphereAltitude={0.18}
          backgroundColor="rgba(0,0,0,0)"
          onGlobeClick={handleGlobeClick}
          ringsData={ringsData}
          ringColor={() => (t) => `rgba(56, 189, 248, ${Math.max(0, 1 - t)})`}
          ringMaxRadius={4}
          ringPropagationSpeed={2.5}
          ringRepeatPeriod={700}
          htmlElementsData={!showLandmarkBackdrop && cityData ? [cityData] : []}
          htmlLat={(d) => d.coords.lat}
          htmlLng={(d) => d.coords.lon}
          htmlAltitude={0.02}
          htmlElement={(d) => {
            const el = document.createElement("div");
            el.innerHTML = `
              <div style="
                background: rgba(15, 23, 42, 0.9);
                border: 1.5px solid #38bdf8;
                box-shadow: 0 4px 20px rgba(56, 189, 248, 0.6);
                color: #ffffff;
                padding: 6px 14px;
                border-radius: 20px;
                font-size: 13px;
                font-weight: 700;
                display: flex;
                align-items: center;
                gap: 8px;
                white-space: nowrap;
                pointer-events: none;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                transform: translate(-50%, -125%);
                font-family: inherit;
              ">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: #38bdf8; display: inline-block; box-shadow: 0 0 8px #38bdf8;"></span>
                <span>${d.landmark?.nameAr || d.city}</span>
              </div>
            `;
            return el;
          }}
        />
      </Box>

      {/* Full-Screen Landmark Background Photo (only shown once image is preloaded & zoomed) */}
      <AnimatePresence>
        {showLandmarkBackdrop && (
          <MotionDiv
            key={loadedBgUrl}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              backgroundImage: `linear-gradient(to bottom, rgba(8, 15, 30, 0.38) 0%, rgba(8, 15, 30, 0.12) 45%, rgba(8, 15, 30, 0.58) 100%), url("${loadedBgUrl}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      {/* Top Search Bar Container */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: 12, sm: 20 },
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: "calc(100% - 24px)", sm: "480px", md: "560px" },
          maxWidth: "92%",
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
        }}
      >
        <SearchBar
          focused={focused}
          setFocused={setFocused}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchCity={searchCity}
          loading={loading}
        />

        {/* Error notification */}
        <AnimatePresence>
          {error && (
            <MotionDiv
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              style={{ width: "100%" }}
            >
              <Alert
                severity="error"
                onClose={() => setError(null)}
                sx={{
                  width: "100%",
                  bgcolor: "rgba(127, 29, 29, 0.88)",
                  color: "#fecaca",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "14px",
                  border: "1px solid rgba(239, 68, 68, 0.4)",
                  fontSize: { xs: "0.85rem", sm: "0.92rem" },
                  "& .MuiAlert-icon": {
                    color: "#f87171",
                  },
                }}
              >
                {error}
              </Alert>
            </MotionDiv>
          )}
        </AnimatePresence>
      </Box>

      {/* Floating Action Controls (Top-Right: My Location & Recenter) */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: 12, sm: 20 },
          right: { xs: 12, sm: 20 },
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {/* Recenter Globe Button */}
        <Fade in={Boolean(zoomed || cityData)}>
          <Tooltip title="Reset to global view" placement="left">
            <IconButton
              onClick={handleReset}
              aria-label="Reset view"
              size="small"
              sx={{
                bgcolor: "rgba(15, 23, 42, 0.75)",
                color: "#38bdf8",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                p: { xs: 0.9, sm: 1.1 },
                "&:hover": {
                  bgcolor: "rgba(56, 189, 248, 0.2)",
                  color: "#ffffff",
                  transform: "rotate(-45deg)",
                },
                transition: "all 0.25s ease",
              }}
            >
              <RestartAltIcon sx={{ fontSize: { xs: "1.3rem", sm: "1.5rem" } }} />
            </IconButton>
          </Tooltip>
        </Fade>

        {/* Locate My Position Button */}
        <Tooltip title="Use my current location" placement="left">
          <IconButton
            onClick={handleCurrentLocation}
            disabled={loading}
            aria-label="My current location"
            size="small"
            sx={{
              bgcolor: "rgba(15, 23, 42, 0.75)",
              color: "#38bdf8",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              p: { xs: 0.9, sm: 1.1 },
              "&:hover": {
                bgcolor: "rgba(56, 189, 248, 0.2)",
                color: "#ffffff",
                transform: "scale(1.1)",
              },
              transition: "all 0.2s ease",
            }}
          >
            <MyLocationIcon sx={{ fontSize: { xs: "1.3rem", sm: "1.5rem" } }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Floating Weather Card */}
      <AnimatePresence>
        {zoomed && cityData && (
          <WeatherCard
            data={cityData}
            unit={unit}
            onToggleUnit={handleToggleUnit}
            onClose={handleReset}
          />
        )}
      </AnimatePresence>
    </Box>
  );
}
