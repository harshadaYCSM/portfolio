import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { useScrollProgress } from '../hooks/useScrollAnimation';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const ScrollProgress = () => {
  const scrollProgress = useScrollProgress();
  const { isDarkMode } = useCustomTheme();

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1300,
        height: 4,
      }}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress / 100 }}
        transition={{ duration: 0.1 }}
        style={{
          height: '100%',
          background: isDarkMode
            ? 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
          transformOrigin: 'left',
        }}
      />
    </Box>
  );
};

export default ScrollProgress;