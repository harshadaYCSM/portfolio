import React from "react";
import { Box } from "@mui/material";
import About from "../components/About";
// import Projects from "./Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Work from "../components/Work";
import Intro from "../components/Intro";

function Body() {
  // The ids assigned to sections act as guides to anchor tags in NavBar
  return (
    <Box component="main">
      <Box component="section" id="intro">
        <Intro />
      </Box>
      <Box component="section" id="about">
        <About />
      </Box>
      <Box component="section" id="skills">
        <Skills />
      </Box>
      <Box component="section" id="work">
        <Work />
      </Box>
      {/* <Box component="section" id="projects">
        <Projects />
      </Box> */}
      <Box component="section" id="contact">
        <Contact />
      </Box>
    </Box>
  );
}

export default Body;