import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Download,
  GitHub,
  LinkedIn,
} from "@mui/icons-material";
import { motion } from 'framer-motion';
import TextTypewriter from './TextTypewriter';
import CoderImage from '../assets/coder.png';
import { useTheme as useCustomTheme } from "../context/ThemeContext";
import { useParallax } from '../hooks/useScrollAnimation';

const skills = ["JavaScript", "React", "HTML5", "CSS3", "MUI", "Node.js"];

const Intro = () => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [parallaxRef, parallaxOffset] = useParallax(0.3);

  const handleDownloadResume = () => {
    // TODO: Add resume download functionality
    console.log("Download resume");
  };

  const handleOpenLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 8, md: 12 }, minHeight: "100vh" }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          alignItems="center"
          sx={{ minHeight: { md: "80vh" } }}
        >
          <Grid item xs={12} md={6}>
            <motion.div variants={itemVariants}>
              <Box>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 2,
                  background: isDarkMode
                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Hi there, I'm Harshada
                <Box
                  component="span"
                  sx={{
                    display: "inline-block",
                    ml: 1,
                    fontSize: "0.8em",
                    animation: "wave 2s infinite",
                    transformOrigin: "70% 70%",
                    "@keyframes wave": {
                      "0%": { transform: "rotate(0deg)" },
                      "10%": { transform: "rotate(14deg)" },
                      "20%": { transform: "rotate(-8deg)" },
                      "30%": { transform: "rotate(14deg)" },
                      "40%": { transform: "rotate(-4deg)" },
                      "50%": { transform: "rotate(10deg)" },
                      "60%": { transform: "rotate(0deg)" },
                      "100%": { transform: "rotate(0deg)" },
                    },
                  }}
                >
                  👋🏻
                </Box>
              </Typography>

              <Box sx={{ mb: 4, minHeight: "80px" }}>
                <TextTypewriter />
              </Box>

              <Typography
                variant="body1"
                sx={{
                  mb: 4,
                  color: theme.palette.text.secondary,
                  fontSize: "1.2rem",
                  lineHeight: 1.6,
                  maxWidth: "600px",
                }}
              >
                I'm a passionate frontend developer specializing in creating
                exceptional digital experiences with modern web technologies.
                Currently seeking new opportunities to contribute to innovative
                projects.
              </Typography>

              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h6"
                  sx={{ mb: 2, fontWeight: 600 }}
                >
                  Technologies I work with:
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: 1.5 + index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{
                        scale: 1.1,
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.3 }
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Chip
                        label={skill}
                        variant="outlined"
                        sx={{
                          borderColor: theme.palette.primary.main,
                          color: theme.palette.primary.main,
                          fontWeight: 500,
                          cursor: 'pointer',
                          "&:hover": {
                            backgroundColor: theme.palette.primary.main + "15",
                          },
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  alignItems: { xs: "stretch", sm: "center" },
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  onClick={handleDownloadResume}
                  sx={{
                    borderRadius: 3,
                    py: 1.5,
                    px: 4,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
                    },
                  }}
                >
                  Download Resume
                </Button>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<GitHub />}
                    onClick={() => handleOpenLink("https://github.com/harshadaYCSM")}
                    sx={{
                      borderRadius: 3,
                      py: 1.5,
                      px: 3,
                      borderWidth: 2,
                      "&:hover": {
                        borderWidth: 2,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    GitHub
                  </Button>

                  <Button
                    variant="outlined"
                    startIcon={<LinkedIn />}
                    onClick={() =>
                      handleOpenLink(
                        "https://www.linkedin.com/in/harshada-chaudhari-3a8220b1/"
                      )
                    }
                    sx={{
                      borderRadius: 3,
                      py: 1.5,
                      px: 3,
                      borderWidth: 2,
                      "&:hover": {
                        borderWidth: 2,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    LinkedIn
                  </Button>
                </Box>
              </Box>
            </Box>
            </motion.div>
          </Grid>

        <Grid item xs={12} md={6}>
          <motion.div
            ref={parallaxRef}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{
              transform: `translateY(${parallaxOffset * 0.1}px)`,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: "-20px",
                      left: "-20px",
                      right: "-20px",
                      bottom: "-20px",
                      background: isDarkMode
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      borderRadius: "50%",
                      opacity: 0.1,
                      zIndex: -1,
                      animation: "pulse 3s infinite",
                      "@keyframes pulse": {
                        "0%": {
                          transform: "scale(1)",
                          opacity: 0.1,
                        },
                        "50%": {
                          transform: "scale(1.1)",
                          opacity: 0.2,
                        },
                        "100%": {
                          transform: "scale(1)",
                          opacity: 0.1,
                        },
                      },
                    },
                  }}
                >
                  <motion.img
                    src={CoderImage}
                    alt="Developer illustration"
                    style={{
                      width: "100%",
                      maxWidth: isMobile ? "300px" : "500px",
                      height: "auto",
                      borderRadius: "50%",
                      filter: isDarkMode ? "brightness(0.9)" : "brightness(1)",
                    }}
                    whileHover={{
                      scale: 1.05,
                      filter: isDarkMode ? "brightness(1)" : "brightness(1.1)",
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  />
                </Box>
              </motion.div>

              {/* Floating elements around image */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: '8px',
                    height: '8px',
                    background: isDarkMode 
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '50%',
                    top: `${20 + i * 15}%`,
                    left: `${10 + (i % 2) * 80}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </Box>
          </motion.div>
        </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
};

export default Intro;