import React from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
  Box,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

const POPULAR_CITIES = [
  { name: "Cairo", label: "Cairo" },
  { name: "London", label: "London" },
  { name: "Tokyo", label: "Tokyo" },
  { name: "New York", label: "New York" },
  { name: "Dubai", label: "Dubai" },
  { name: "Paris", label: "Paris" },
];

export default function SearchBar({
  focused,
  setFocused,
  searchQuery,
  setSearchQuery,
  searchCity,
  loading,
}) {
  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (searchQuery && searchQuery.trim() && !loading) {
      searchCity(searchQuery.trim());
    }
  };

  const handleQuickSelect = (cityName) => {
    setSearchQuery(cityName);
    searchCity(cityName);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 1.2,
      }}
    >
      <MotionDiv
        initial={false}
        animate={{
          scale: focused ? 1.01 : 1,
          boxShadow: focused
            ? "0 12px 32px rgba(56, 189, 248, 0.25)"
            : "0 8px 24px rgba(0, 0, 0, 0.55)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ width: "100%", borderRadius: 18 }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ width: "100%" }}
        >
          <TextField
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit(e);
              }
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search city... (e.g. Cairo, Tokyo, London)"
            autoComplete="off"
            variant="outlined"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton
                    type="submit"
                    aria-label="Search"
                    disabled={loading || !searchQuery.trim()}
                    edge="start"
                    size="small"
                    sx={{
                      color: focused ? "#38bdf8" : "rgba(255, 255, 255, 0.8)",
                      p: { xs: 0.5, sm: 0.8 },
                      transition: "all 0.2s ease",
                      "&:hover": {
                        color: "#38bdf8",
                        transform: "scale(1.1)",
                      },
                    }}
                  >
                    <SearchIcon sx={{ fontSize: { xs: "1.3rem", sm: "1.5rem" } }} />
                  </IconButton>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  {loading ? (
                    <CircularProgress
                      size={20}
                      sx={{ color: "#38bdf8", mr: 1 }}
                    />
                  ) : searchQuery ? (
                    <IconButton
                      size="small"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      sx={{
                        color: "rgba(255, 255, 255, 0.8)",
                        mr: 0.5,
                        p: 0.6,
                        borderRadius: "50%",
                        "&:hover": {
                          color: "#ffffff",
                          bgcolor: "rgba(255, 255, 255, 0.15)",
                        },
                      }}
                    >
                      <CloseIcon sx={{ fontSize: "1.1rem" }} />
                    </IconButton>
                  ) : null}
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: loading
                  ? "rgba(15, 23, 42, 0.6)"
                  : "rgba(15, 23, 42, 0.75)",
                height: { xs: "48px", sm: "54px" },
                borderRadius: "18px",
                color: "#ffffff",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                fontSize: { xs: "0.95rem", sm: "1.05rem" },
                "& fieldset": {
                  borderColor: focused
                    ? "#38bdf8"
                    : "rgba(255, 255, 255, 0.2)",
                  borderWidth: focused ? "2px" : "1px",
                  transition: "border-color 0.2s ease",
                },
                "&:hover fieldset": {
                  borderColor: "rgba(255, 255, 255, 0.4)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#38bdf8",
                },
                "& input": {
                  color: "#ffffff",
                  padding: { xs: "10px 4px", sm: "12px 6px" },
                  "&::placeholder": {
                    color: "rgba(255, 255, 255, 0.55)",
                    opacity: 1,
                  },
                },
              },
            }}
          />
        </Box>
      </MotionDiv>

      {/* Quick city suggestions */}
      <Box
        sx={{
          display: "flex",
          gap: { xs: 0.8, sm: 1 },
          overflowX: "auto",
          py: 0.5,
          px: 0.5,
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          justifyContent: { xs: "flex-start", sm: "center" },
        }}
      >
        {POPULAR_CITIES.map((city) => (
          <Chip
            key={city.name}
            label={city.label}
            size="small"
            onClick={() => handleQuickSelect(city.name)}
            disabled={loading}
            sx={{
              bgcolor: "rgba(15, 23, 42, 0.65)",
              color: "rgba(255, 255, 255, 0.85)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              fontSize: { xs: "0.75rem", sm: "0.82rem" },
              height: { xs: "28px", sm: "30px" },
              cursor: "pointer",
              transition: "all 0.2s ease",
              flexShrink: 0,
              "&:hover": {
                bgcolor: "rgba(56, 189, 248, 0.25)",
                borderColor: "#38bdf8",
                color: "#ffffff",
                transform: "translateY(-1px)",
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
