import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "ec4a538a2c976ea4e6c793c318b63f81";

/**
 * Normalizes latitude to [-90, 90] and longitude to [-180, 180]
 */
export const normalizeCoords = (lat, lon) => {
  let normalizedLat = Number(lat);
  let normalizedLon = Number(lon);

  if (isNaN(normalizedLat) || isNaN(normalizedLon)) {
    return { lat: 0, lon: 0 };
  }

  // Clamp latitude to [-90, 90]
  normalizedLat = Math.max(-90, Math.min(90, normalizedLat));

  // Normalize longitude to [-180, 180]
  normalizedLon = ((normalizedLon + 180) % 360 + 360) % 360 - 180;
  if (normalizedLon === -180 && lon > 0) normalizedLon = 180;

  return {
    lat: Number(normalizedLat.toFixed(4)),
    lon: Number(normalizedLon.toFixed(4)),
  };
};

/**
 * Searches coordinates for a city by query string (supports English, Arabic, etc.)
 */
export const searchCityGeo = async (query) => {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const res = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
    params: {
      q: cleanQuery,
      limit: 5,
      appid: API_KEY,
    },
  });
  return res.data || [];
};

/**
 * Finds the best match from geocoding results for a given query
 */
export const pickBestCityMatch = (geoList, query) => {
  if (!geoList || geoList.length === 0) return null;
  const qLower = query.trim().toLowerCase();

  // 1. Direct name match
  const exactName = geoList.find((c) => c.name?.toLowerCase() === qLower);
  if (exactName) return exactName;

  // 2. Local names match (e.g. Arabic, French, German)
  const localNameMatch = geoList.find(
    (c) =>
      c.local_names &&
      Object.values(c.local_names).some(
        (val) => typeof val === "string" && val.toLowerCase() === qLower
      )
  );
  if (localNameMatch) return localNameMatch;

  // 3. Partial match in local names
  const partialLocalMatch = geoList.find(
    (c) =>
      c.local_names &&
      Object.values(c.local_names).some(
        (val) => typeof val === "string" && val.toLowerCase().includes(qLower)
      )
  );
  if (partialLocalMatch) return partialLocalMatch;

  // 4. Default to first match
  return geoList[0];
};

/**
 * Gets location details for coordinates via reverse geocoding
 */
export const getReverseGeo = async (lat, lon) => {
  try {
    const norm = normalizeCoords(lat, lon);
    const res = await axios.get("https://api.openweathermap.org/geo/1.0/reverse", {
      params: {
        lat: norm.lat,
        lon: norm.lon,
        limit: 1,
        appid: API_KEY,
      },
    });
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (error) {
    console.warn("Reverse geocode failed:", error);
    return null;
  }
};

/**
 * Gets current weather data for coordinates
 */
export const getWeatherByCoords = async (lat, lon) => {
  const norm = normalizeCoords(lat, lon);
  const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
    params: {
      lat: norm.lat,
      lon: norm.lon,
      appid: API_KEY,
      units: "metric",
    },
  });
  return res.data;
};

/**
 * Gets 5-day forecast grouped by day
 */
export const getForecastByCoords = async (lat, lon) => {
  try {
    const norm = normalizeCoords(lat, lon);
    const res = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
      params: {
        lat: norm.lat,
        lon: norm.lon,
        appid: API_KEY,
        units: "metric",
      },
    });

    if (!res.data || !res.data.list) return [];

    const dailyMap = {};
    const today = new Date().toISOString().split("T")[0];

    for (const item of res.data.list) {
      const date = item.dt_txt.split(" ")[0];
      if (date === today) continue;

      if (!dailyMap[date]) {
        dailyMap[date] = {
          date,
          dayName: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
          temp_min: Math.round(item.main.temp_min),
          temp_max: Math.round(item.main.temp_max),
          icon: item.weather[0]?.icon,
          desc: item.weather[0]?.description,
          main: item.weather[0]?.main,
        };
      } else {
        dailyMap[date].temp_min = Math.min(dailyMap[date].temp_min, Math.round(item.main.temp_min));
        dailyMap[date].temp_max = Math.max(dailyMap[date].temp_max, Math.round(item.main.temp_max));
        if (item.dt_txt.includes("12:00:00")) {
          dailyMap[date].icon = item.weather[0]?.icon;
          dailyMap[date].desc = item.weather[0]?.description;
        }
      }
    }

    return Object.values(dailyMap).slice(0, 5);
  } catch (error) {
    console.warn("Forecast fetch failed:", error);
    return [];
  }
};
