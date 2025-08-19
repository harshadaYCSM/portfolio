import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  useTheme,
} from '@mui/material';
import { projects } from '../assets/info';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const ProjectItem = ({ project }) => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();

  return (
    <Card
      sx={{
        borderRadius: 3,
        background: isDarkMode
          ? 'rgba(30, 41, 59, 0.6)'
          : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${
          isDarkMode
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(0, 0, 0, 0.05)'
        }`,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: theme.palette.text.primary,
            mb: 1,
          }}
        >
          {project}
        </Typography>
        
        <Typography
          variant="subtitle2"
          sx={{
            color: theme.palette.primary.main,
            fontWeight: 600,
            mb: 3,
          }}
        >
          {projects[project].duration}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: theme.palette.text.secondary,
            lineHeight: 1.7,
            mb: 3,
          }}
        >
          {projects[project].description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {projects[project].tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              variant="outlined"
              size="small"
              sx={{
                borderColor: isDarkMode
                  ? theme.palette.primary.light
                  : theme.palette.primary.main,
                color: isDarkMode
                  ? theme.palette.primary.light
                  : theme.palette.primary.main,
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: isDarkMode
                    ? theme.palette.primary.light + '20'
                    : theme.palette.primary.main + '15',
                },
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProjectItem;
