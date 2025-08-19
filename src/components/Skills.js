import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Grid,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Code,
  Build,
  Group,
  Tv,
  Analytics,
} from '@mui/icons-material';
import { skillSet, skillTypes } from '../assets/info';
import { useTheme as useCustomTheme } from "../context/ThemeContext";
import AnimatedSection from './AnimatedSection';

const categoryIcons = {
  'Front-end Development': <Code />,
  'Development Tools & Environment': <Build />,
  'Collaboration & Project Management': <Group />,
  'Smart TV Development': <Tv />,
  'Web Analytics & Others': <Analytics />,
};

const Skills = () => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: isDarkMode
          ? 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%)'
          : 'linear-gradient(180deg, rgba(248, 250, 252, 0.8) 0%, rgba(241, 245, 249, 0.8) 100%)',
      }}
    >
      <Container maxWidth="xl">
        <AnimatedSection animation="fadeInUp" delay={0.2}>
          <Box textAlign="center" sx={{ mb: 8 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                mb: 3,
                background: isDarkMode
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Skills & Technologies
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              A comprehensive overview of my technical expertise and the tools I use
              to create exceptional digital experiences.
            </Typography>
          </Box>
        </AnimatedSection>

        <Grid container spacing={4}>
          {skillTypes &&
            skillTypes.map((skillType, index) => (
              <Grid item xs={12} md={6} lg={4} key={skillType}>
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.4, 0, 0.2, 1]
                  }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 4,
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
                        transform: 'translateY(-8px)',
                        boxShadow: isDarkMode
                          ? '0 20px 40px rgba(0, 0, 0, 0.3)'
                          : '0 20px 40px rgba(0, 0, 0, 0.1)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mb: 3,
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 48,
                            height: 48,
                            borderRadius: 3,
                            background: isDarkMode
                              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            mr: 2,
                          }}
                        >
                          {categoryIcons[skillType] || <Code />}
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: theme.palette.text.primary,
                            fontSize: '1.1rem',
                          }}
                        >
                          {skillType}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 1.5,
                        }}
                      >
                        {skillSet[skillType]?.map((skill, skillIndex) => (
                          <Chip
                            key={skill}
                            label={skill}
                            variant="outlined"
                            sx={{
                              borderColor: isDarkMode
                                ? theme.palette.primary.light
                                : theme.palette.primary.main,
                              color: isDarkMode
                                ? theme.palette.primary.light
                                : theme.palette.primary.main,
                              fontWeight: 500,
                              fontSize: '0.875rem',
                              height: 36,
                              borderRadius: 2,
                              transition: 'all 0.3s ease',
                              animation: `fadeInUp 0.6s ease-out ${
                                (index * 100 + skillIndex * 50) / 1000
                              }s both`,
                              '&:hover': {
                                backgroundColor: isDarkMode
                                  ? theme.palette.primary.light + '20'
                                  : theme.palette.primary.main + '15',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                              },
                              '@keyframes fadeInUp': {
                                '0%': {
                                  opacity: 0,
                                  transform: 'translateY(20px)',
                                },
                                '100%': {
                                  opacity: 1,
                                  transform: 'translateY(0)',
                                },
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
        </Grid>

        {/* Skills Summary */}
        <AnimatedSection animation="scaleIn" delay={0.8}>
          <Box
            sx={{
              mt: 8,
              p: 4,
              borderRadius: 4,
              background: isDarkMode
                ? 'rgba(30, 41, 59, 0.4)'
                : 'rgba(255, 255, 255, 0.6)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${
                isDarkMode
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(0, 0, 0, 0.05)'
              }`,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: theme.palette.text.primary,
              }}
            >
              Always Learning & Growing
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '800px',
                mx: 'auto',
                lineHeight: 1.7,
              }}
            >
              Technology evolves rapidly, and so do I. I'm constantly exploring new
              frameworks, tools, and best practices to stay at the forefront of
              web development and deliver cutting-edge solutions.
            </Typography>
          </Box>
        </AnimatedSection>
      </Container>
    </Box>
  );
};

export default Skills;