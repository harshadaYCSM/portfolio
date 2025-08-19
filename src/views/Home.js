import React from "react";
import { Box } from "@mui/material";
import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";
import ScrollProgress from "../components/ScrollProgress";
import FloatingParticles from "../components/FloatingParticles";
import CursorFollower from "../components/CursorFollower";

function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ScrollProgress />
      <FloatingParticles count={30} />
      <CursorFollower />
      
      <Header />
      <Box component="main" sx={{ flexGrow: 1, position: "relative", zIndex: 1 }}>
        <Body />
      </Box>
      <Footer />
    </Box>
  );
}

export default Home;