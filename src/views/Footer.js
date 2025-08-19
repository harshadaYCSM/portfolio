import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
  Divider,
  useTheme,
} from "@mui/material";
import {
  GitHub,
  LinkedIn,
  Email,
  Favorite,
  KeyboardArrowUp,
} from "@mui/icons-material";
import { useTheme as useCustomTheme } from "../context/ThemeContext";

function Footer() {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSocialClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      component="footer"
      sx={{
        background: isDarkMode
          ? "linear-gradient(180deg, rgba(15, 23, 42, 1) 0%, rgba(30, 41, 59, 1) 100%)"
          : "linear-gradient(180deg, rgba(248, 250, 252, 1) 0%, rgba(241, 245, 249, 1) 100%)",
        borderTop: `1px solid ${theme.palette.divider}`,
        py: 6,
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} alignItems="center">
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                background: isDarkMode
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 2,
                textAlign: { xs: "center", md: "left" },
              }}
            >
              Harshada Chaudhari
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                textAlign: { xs: "center", md: "left" },
                lineHeight: 1.6,
              }}
            >
              Frontend Developer passionate about creating exceptional digital experiences
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "center" },
                gap: 4,
              }}
            >
              {["About", "Skills", "Work", "Contact"].map((link) => (
                <Typography
                  key={link}
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    cursor: "pointer",
                    transition: "color 0.3s ease",
                    "&:hover": {
                      color: theme.palette.primary.main,
                    },
                  }}
                  onClick={() => {
                    const element = document.querySelector(`#${link.toLowerCase()}`);
                    if (element) {
                      element.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Social Links */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-end" },
                gap: 2,
              }}
            >
              <IconButton
                onClick={() => handleSocialClick("https://github.com/harshadaYCSM")}
                sx={{
                  background: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.2)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  color: theme.palette.text.primary,
                  "&:hover": {
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <GitHub />
              </IconButton>
              <IconButton
                onClick={() =>
                  handleSocialClick(
                    "https://www.linkedin.com/in/harshada-chaudhari-3a8220b1/"
                  )
                }
                sx={{
                  background: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.2)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  color: theme.palette.text.primary,
                  "&:hover": {
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                onClick={() => handleSocialClick("mailto:charsh18@gmail.com")}
                sx={{
                  background: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.2)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  color: theme.palette.text.primary,
                  "&:hover": {
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Email />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, opacity: 0.3 }} />

        {/* Copyright */}
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "center", md: "space-between" },
            alignItems: "center",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                textAlign: "center",
              }}
            >
              Made with
            </Typography>
            <Favorite
              sx={{
                color: "#e91e63",
                fontSize: "1rem",
                animation: "heartbeat 1.5s infinite",
                "@keyframes heartbeat": {
                  "0%": { transform: "scale(1)" },
                  "50%": { transform: "scale(1.1)" },
                  "100%": { transform: "scale(1)" },
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                textAlign: "center",
              }}
            >
              by Harshada Chaudhari
            </Typography>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.secondary,
              textAlign: "center",
            }}
          >
            © {new Date().getFullYear()} All rights reserved
          </Typography>
        </Box>
      </Container>

      {/* Scroll to Top Button */}
      <IconButton
        onClick={scrollToTop}
        sx={{
          position: "absolute",
          top: -25,
          right: { xs: 20, md: 40 },
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          width: 50,
          height: 50,
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
          "&:hover": {
            background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
            transform: "translateY(-2px)",
            boxShadow: "0 12px 35px rgba(0, 0, 0, 0.2)",
          },
        }}
      >
        <KeyboardArrowUp />
      </IconButton>
    </Box>
  );
}

export default Footer;