import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Box,
} from '@mui/material';
import { Favorite, Settings, Brightness4, Brightness7 } from '@mui/icons-material';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'next/router';
import CategoryCard from '@/components/CategoryCard';
import CategoryPage from '@/components/CategoryPage';
import FavoritesScreen from '@/components/FavoritesScreen';
import SettingsScreen from '@/components/SettingsScreen';
import { categories } from '@/lib/categories';
import { getFavorites } from '@/lib/utils';
import { getStorageData } from '@/lib/storage';
import Logo from '@/components/Logo';

type Screen = 'home' | 'category' | 'favorites' | 'settings';

export default function Home() {
  const theme = useTheme();
  const router = useRouter();
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [favorites, setFavorites] = useState(getFavorites());
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(
    getStorageData().theme
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    getStorageData().notificationsEnabled
  );
  const [notificationTime, setNotificationTime] = useState(
    getStorageData().notificationTime
  );
  const [showSaveMessage, setShowSaveMessage] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;
    const screenParam = Array.isArray(router.query.screen)
      ? router.query.screen[0]
      : router.query.screen;

    if (screenParam === 'favorites' || screenParam === 'settings') {
      setCurrentScreen(screenParam);
      if (screenParam === 'favorites') {
        setFavorites(getFavorites());
      }
      return;
    }

    if (screenParam === 'home') {
      setCurrentScreen('home');
      return;
    }

    if (!screenParam) {
      setCurrentScreen((prev) =>
        prev === 'favorites' || prev === 'settings' ? 'home' : prev
      );
    }
  }, [router.isReady, router.query.screen]);

  const navigateTo = (screen: Exclude<Screen, 'category'>) => {
    setCurrentScreen(screen);
    if (screen === 'favorites') {
      setFavorites(getFavorites());
    }
    const query = screen === 'home' ? {} : { screen };
    router.push({ pathname: '/', query }, undefined, { shallow: true });
  };

  const handleThemeToggle = () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newTheme);
    const { setStorageData } = require('@/lib/storage');
    setStorageData({ theme: newTheme });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('themeChanged'));
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentScreen('category');
  };

  const handleBackToHome = () => {
    setSelectedCategory('');
    setFavorites(getFavorites());
    navigateTo('home');
  };

  const handleRemoveFavorite = (quoteId: string) => {
    const { removeFromFavorites } = require('@/lib/utils');
    removeFromFavorites(quoteId);
    setFavorites(getFavorites());
  };

  const handleSaveSettings = () => {
    const { setStorageData } = require('@/lib/storage');
    setStorageData({
      theme: themeMode,
      notificationsEnabled,
      notificationTime,
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('themeChanged'));
    }

    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 3000);
  };

  return (
    <>
      <Head>
        <title>Daily Motivation ✨</title>
        <meta name="description" content="Get inspired with daily motivational quotes by category" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        {/* App Bar */}
        <AppBar
          position="sticky"
          elevation={0}
          color="transparent"
          sx={{
            background: theme.palette.mode === 'dark'
              ? 'rgba(18, 18, 18, 0.85)'
              : 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(108,99,255,0.12)'}`,
          }}
        >
          <Toolbar sx={{ gap: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Logo />
            </Box>

            {/* Dark/Light Mode Toggle */}
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
              <IconButton
                onClick={handleThemeToggle}
                color="inherit"
                sx={{ mr: 1 }}
                title={themeMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                aria-label={themeMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {themeMode === 'light' ? <Brightness4 /> : <Brightness7 />}
              </IconButton>
            </Box>

            <IconButton
              color="inherit"
              onClick={() => navigateTo('favorites')}
              sx={{
                mr: 1,
                backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.9)' : 'transparent',
                boxShadow: theme.palette.mode === 'light' ? '0 10px 20px rgba(108,99,255,0.18)' : 'none',
              }}
              title="Favorites"
              aria-label={`Favorites, ${favorites.length} items`}
            >
              <Badge badgeContent={favorites.length} color="secondary">
                <Favorite />
              </Badge>
            </IconButton>

            <IconButton
              color="inherit"
              onClick={() => navigateTo('settings')}
              sx={{
                backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.9)' : 'transparent',
                boxShadow: theme.palette.mode === 'light' ? '0 10px 20px rgba(108,99,255,0.18)' : 'none',
              }}
              title="Settings"
              aria-label="Settings"
            >
              <Settings />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        {currentScreen === 'home' && (
          <Box
            sx={{
              pb: { xs: 6, md: 8 },
              pt: { xs: 5, md: 7 },
              background:
                theme.palette.mode === 'dark'
                  ? 'transparent'
                  : 'linear-gradient(180deg, rgba(108,99,255,0.08) 0%, rgba(255,255,255,0.6) 40%, rgba(249,247,255,1) 100%)',
            }}
          >
            <Container maxWidth="lg">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Box sx={{ maxWidth: 720, mx: 'auto', textAlign: 'center', px: { xs: 2, sm: 0 }, mb: 6 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                      lineHeight: 1.05,
                      background: theme.palette.mode === 'dark'
                        ? 'linear-gradient(135deg, #9ba7ff 0%, #caa9ff 100%)'
                        : 'linear-gradient(135deg, #6c63ff 0%, #ff6f91 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Choose Your Inspiration
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ fontSize: '1.1rem', maxWidth: 540, mx: 'auto' }}
                  >
                    Curated quote playlists for whatever mood you&apos;re in. Tap a card, grab a mantra, breathe it in.
                  </Typography>
                </Box>

                <Grid container spacing={3}>
                  {categories.map((category, index) => (
                    <Grid item xs={12} sm={6} md={4} key={category.id}>
                      <CategoryCard
                        category={category}
                        index={index}
                        onClick={() => handleCategoryClick(category.id)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </Container>
          </Box>
        )}

        {currentScreen === 'category' && (
          <CategoryPage
            categoryId={selectedCategory}
            onBack={handleBackToHome}
          />
        )}

        {currentScreen === 'favorites' && (
          <FavoritesScreen
            favorites={favorites}
            onRemove={handleRemoveFavorite}
            onBack={handleBackToHome}
            onShare={async (quote) => {
              const shareText = `"${quote.content}" - ${quote.author}`;
              if (navigator.share) {
                try {
                  await navigator.share({ text: shareText });
                  return;
                } catch (err) {
                  // User cancelled, fall through to clipboard
                }
              }
              try {
                await navigator.clipboard.writeText(shareText);
              } catch (err) {
                console.error('Failed to copy to clipboard:', err);
              }
            }}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsScreen
            theme={themeMode}
            notificationsEnabled={notificationsEnabled}
            notificationTime={notificationTime}
            onThemeChange={setThemeMode}
            onNotificationsToggle={setNotificationsEnabled}
            onNotificationTimeChange={setNotificationTime}
            onBack={handleBackToHome}
            onSave={handleSaveSettings}
            showSaveMessage={showSaveMessage}
          />
        )}
      </Box>
    </>
  );
}
