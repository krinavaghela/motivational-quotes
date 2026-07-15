'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const Logo: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      component={Link}
      href="/"
      aria-label="Daily Motivation home"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        textDecoration: 'none',
        color: theme.palette.text.primary,
      }}
    >
      <Box
        component="img"
        src="/logo.svg"
        alt="Daily Motivation logo"
        sx={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          boxShadow: '0 10px 20px rgba(108, 99, 255, 0.25)',
        }}
      />
      <Box sx={{ lineHeight: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            letterSpacing: 0.4,
            textTransform: 'uppercase',
            fontSize: '1rem',
            background: 'linear-gradient(135deg, #6c63ff 0%, #ff6f91 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Daily Motivation
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: theme.palette.text.secondary,
            letterSpacing: 2,
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          spark your day
        </Typography>
      </Box>
    </Box>
  );
};

export default Logo;


