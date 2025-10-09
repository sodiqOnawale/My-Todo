import React from 'react';
import {AppBar, Toolbar, Typography, IconButton, Box, useTheme} from '@mui/material'
import { Brightness4, Brightness7 } from '@mui/icons-material';
import {motion} from 'framer-motion';
import { ThemeMode } from '../theme/theme';

export interface HeaderProps {
  themeMode?: ThemeMode;
  onThemeToggle?: () => void;
}

export const Header = ({themeMode, onThemeToggle}: HeaderProps) => {
    const theme = useTheme();

    return (
        <motion.div
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5}}
        >
          <AppBar
            position="static"
            elevation={0}
            sx={{
              background: 'transparent',
              color: theme.palette.text.primary,
              mb: 3,
              borderBottom: `1px solid ${theme.palette.divider}`,
              pb: 2
            }}
          >
            <Toolbar sx={{ px: 0 }}>
              <Box sx={{ flexGrow: 1}}>
                <Typography
                  variant="h4"
                  component="h1"
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    mb: 0.5
                  }}
                >
                  <span>✨</span>
                  My Todo App
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{fontStyle: 'italic'}}
                >
                  Your daily dose of productivity
                </Typography>
              </Box>
              <IconButton 
                onClick={onThemeToggle}
                color="primary"
                sx={{
                  border: `2px solid ${theme.palette.divider}`,
                  width: 48,
                  height: 48,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: theme.palette.primary.main,
                    background: theme.palette.primary.main + '10',
                    transform: 'scale(1.05)',
                  }
                }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0}}
                  transition={{duration: 0.3}}
                >
                  {themeMode === 'light' ? <Brightness4/> : <Brightness7 />}
                </motion.div>
              </IconButton>
            </Toolbar>
          </AppBar>
        </motion.div>
    )
}