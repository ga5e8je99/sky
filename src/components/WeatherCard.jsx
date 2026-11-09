import React, { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  IconButton,
  Chip,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";
import CompressIcon from "@mui/icons-material/Compress";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { motion } from "framer-motion";
import WeatherIcon from "./WeatherIcon";

const MotionDiv = motion.div;

export default React.memo(function WeatherCard({
  data,
  unit = "C",
  onToggleUnit,
  onClose,
}) {
  const [showForecast, setShowForecast] = useState(false);

  if (!data) return null;

  const toUnit = (celsius) => {
    if (celsius === undefined || celsius === null) return "--";
    if (unit === "F") {
      return `${Math.round((celsius * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  };

  const toUnitVal = (celsius) => {
    if (celsius === undefined || celsius === null) return "--";
    if (unit === "F") {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return Math.round(celsius);
  };

  const hasForecast = data.forecast && data.forecast.length > 0;
  const isCoordinatesTitle = data.city?.startsWith("Coordinates (");
  const displayTitle =
    isCoordinatesTitle && data.landmark
      ? data.landmark.nameAr || data.landmark.country
      : data.city;

  return (
    <Box
      sx={{
        position: "absolute",
        zIndex: 30,
        bottom: { xs: 14, sm: 24 },
        left: { xs: "50%", sm: 24 },
        transform: { xs: "translateX(-50%)", sm: "none" },
        width: { xs: "calc(100% - 24px)", sm: "390px", md: "420px" },
        maxWidth: "440px",
        maxHeight: { xs: "82dvh", sm: "80vh" },
        pointerEvents: "auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <MotionDiv
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ width: "100%" }}
      >
        <Card
          sx={{
            borderRadius: "22px",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.65)",
            color: "#ffffff",
            overflow: "hidden",
            maxHeight: { xs: "82dvh", sm: "80vh" },
            display: "flex",
            flexDirection: "column",
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2, sm: 2.5 },
              overflowY: "auto",
              "&::-webkit-scrollbar": { width: 4 },
              "&::-webkit-scrollbar-thumb": {
                bgcolor: "rgba(255,255,255,0.2)",
                borderRadius: 2,
              },
              "&:last-child": { pb: { xs: 2, sm: 2.5 } },
            }}
          >
            {/* Header */}
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 1.2,
                mb: 1.5,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0, flex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, flexWrap: "wrap" }}>
                  <LocationOnIcon sx={{ color: "#38bdf8", fontSize: "1.25rem", flexShrink: 0 }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.05rem", sm: "1.2rem" },
                      lineHeight: 1.3,
                      wordBreak: "break-word",
                    }}
                    title={displayTitle}
                  >
                    {displayTitle}
                  </Typography>
                  {data.country && (
                    <Chip
                      label={data.country}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        bgcolor: "rgba(56, 189, 248, 0.2)",
                        color: "#7dd3fc",
                        border: "1px solid rgba(56, 189, 248, 0.35)",
                      }}
                    />
                  )}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    textTransform: "capitalize",
                    color: "rgba(255, 255, 255, 0.75)",
                    mt: 0.4,
                    fontSize: { xs: "0.85rem", sm: "0.92rem" },
                  }}
                >
                  {data.desc}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, flexShrink: 0 }}>
                {/* Unit Switcher */}
                <Button
                  onClick={onToggleUnit}
                  size="small"
                  aria-label="Toggle Temperature Unit"
                  sx={{
                    minWidth: 36,
                    height: 32,
                    p: 0,
                    borderRadius: "10px",
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    color: "#38bdf8",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    "&:hover": {
                      bgcolor: "rgba(56, 189, 248, 0.2)",
                      borderColor: "#38bdf8",
                    },
                  }}
                >
                  °{unit}
                </Button>

                {/* Close Button */}
                <IconButton
                  onClick={onClose}
                  aria-label="Close weather card"
                  size="small"
                  sx={{
                    color: "rgba(255, 255, 255, 0.75)",
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    p: 0.7,
                    borderRadius: "50%",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                      transform: "scale(1.08)",
                    },
                  }}
                >
                  <CloseIcon sx={{ fontSize: "1.1rem" }} />
                </IconButton>
              </Box>
            </Box>

            {/* Main Temperature Section with WeatherIcon */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                p: { xs: 1.5, sm: 2 },
                mb: 1.5,
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "2.4rem", sm: "2.9rem" },
                    fontWeight: 800,
                    lineHeight: 1,
                    color: "#ffffff",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {toUnit(data.temp)}
                </Typography>
                {data.temp_min !== undefined && data.temp_max !== undefined && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(255, 255, 255, 0.65)",
                      display: "block",
                      mt: 0.6,
                      fontWeight: 500,
                      fontSize: { xs: "0.78rem", sm: "0.85rem" },
                    }}
                  >
                    H: {toUnitVal(data.temp_max)}° · L: {toUnitVal(data.temp_min)}°
                  </Typography>
                )}
              </Box>

              {/* Vector SVG Weather Icon */}
              <WeatherIcon
                code={data.icon || "01d"}
                condition={data.main || "Clear"}
                size={66}
                desc={data.desc}
              />
            </Box>

            {/* Metrics Grid */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1.2,
                mb: hasForecast ? 1.5 : 0,
              }}
            >
              {/* Feels Like */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.2,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <ThermostatIcon sx={{ color: "#f87171", fontSize: "1.2rem" }} />
                <Box>
                  <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.55)", display: "block" }}>
                    Feels like
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {toUnit(data.feels_like)}
                  </Typography>
                </Box>
              </Box>

              {/* Humidity */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.2,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <WaterDropIcon sx={{ color: "#38bdf8", fontSize: "1.2rem" }} />
                <Box>
                  <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.55)", display: "block" }}>
                    Humidity
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {data.humidity}%
                  </Typography>
                </Box>
              </Box>

              {/* Wind Speed */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.2,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <AirIcon sx={{ color: "#34d399", fontSize: "1.2rem" }} />
                <Box>
                  <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.55)", display: "block" }}>
                    Wind
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {data.wind_speed !== undefined ? `${data.wind_speed} m/s` : "N/A"}
                  </Typography>
                </Box>
              </Box>

              {/* Pressure */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1.2,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <CompressIcon sx={{ color: "#fbbf24", fontSize: "1.2rem" }} />
                <Box>
                  <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.55)", display: "block" }}>
                    Pressure
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {data.pressure} hPa
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* 5-Day Forecast Section */}
            {hasForecast && (
              <Box sx={{ mt: 1 }}>
                <Button
                  fullWidth
                  size="small"
                  onClick={() => setShowForecast((prev) => !prev)}
                  startIcon={<CalendarMonthIcon sx={{ fontSize: "1.1rem" }} />}
                  sx={{
                    color: "#7dd3fc",
                    bgcolor: "rgba(56, 189, 248, 0.1)",
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    py: 0.6,
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                    "&:hover": {
                      bgcolor: "rgba(56, 189, 248, 0.2)",
                    },
                  }}
                >
                  {showForecast ? "Hide 5-Day Forecast" : "Show 5-Day Forecast"}
                </Button>

                {showForecast && (
                  <Box
                    sx={{
                      mt: 1.2,
                      display: "flex",
                      gap: 1,
                      overflowX: "auto",
                      pb: 0.5,
                      scrollbarWidth: "none",
                      "&::-webkit-scrollbar": { display: "none" },
                    }}
                  >
                    {data.forecast.map((item) => (
                      <Box
                        key={item.date}
                        sx={{
                          flex: "0 0 72px",
                          p: 1,
                          bgcolor: "rgba(255, 255, 255, 0.05)",
                          borderRadius: "12px",
                          border: "1px solid rgba(255, 255, 255, 0.06)",
                          textAlign: "center",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 700, color: "#38bdf8" }}>
                          {item.dayName}
                        </Typography>
                        <WeatherIcon code={item.icon || "01d"} size={32} desc={item.desc} />
                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: "0.75rem", mt: 0.4 }}>
                          {toUnitVal(item.temp_max)}°
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.7rem" }}
                        >
                          {toUnitVal(item.temp_min)}°
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            )}
          </CardContent>
        </Card>
      </MotionDiv>
    </Box>
  );
});
