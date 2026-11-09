import React from "react";
import { Box } from "@mui/material";
import GlobeComponent from "../components/GlobeComponent";

export default function Home() {
  return (
    <Box
      component="main"
      sx={{
        height: "100dvh",
        width: "100vw",
        overflow: "hidden",
        bgcolor: "#000000",
        position: "relative",
      }}
    >
      <GlobeComponent />
    </Box>
  );
}
