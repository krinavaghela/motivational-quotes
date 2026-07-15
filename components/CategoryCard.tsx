'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  alpha,
} from '@mui/material';
import { motion } from 'framer-motion';
import { Category } from '@/lib/categories';
import { useTheme } from '@mui/material/styles';

interface CategoryCardProps {
  category: Category;
  index: number;
  onClick: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, index, onClick }) => {
  const theme = useTheme();

  const backgroundGradient = `linear-gradient(135deg, ${category.gradient[0]} 0%, ${category.gradient[1]} 100%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        onClick={onClick}
        sx={{
          height: '100%',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 4,
          background:
            theme.palette.mode === 'light'
              ? `linear-gradient(145deg, rgba(255,255,255,0.9) 0%, ${alpha(category.color, 0.55)} 45%, ${alpha(category.color, 0.85)} 100%)`
              : backgroundGradient,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: `0 14px 28px ${alpha(category.color, 0.4)}`,
          },
        }}
        elevation={2}
      >
        <CardContent
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            minHeight: 200,
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              fontSize: 64,
              mb: 2,
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
            }}
          >
            {category.emoji}
          </Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: theme.palette.mode === 'light' ? '#241c44' : '#fff',
              mb: 1,
              textShadow: theme.palette.mode === 'light' ? 'none' : '0 2px 4px rgba(0,0,0,0.2)',
            }}
          >
            {category.name}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: theme.palette.mode === 'light' ? alpha('#1b1537', 0.75) : alpha('#fff', 0.9),
              textShadow: theme.palette.mode === 'light' ? 'none' : '0 1px 2px rgba(0,0,0,0.2)',
            }}
          >
            {category.description}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CategoryCard;


