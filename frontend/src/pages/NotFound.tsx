import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Paper } from '@mui/material';
import { useLanguage } from '@contexts/LanguageContext';
import { colors } from '@constants/colors';

const NotFound: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/overview');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: colors.background.default,
        p: 3,
      }}
    >
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          bgcolor: colors.background.default,
          border: `1px solid ${colors.border.default}`,
          maxWidth: 500,
        }}
      >
        <Typography variant="h1" sx={{ fontSize: 120, fontWeight: 'bold', color: colors.text.primary, mb: 2 }}>
          404
        </Typography>
        <Typography variant="h4" gutterBottom sx={{ color: colors.text.primary, mb: 2 }}>
          {t('notFound.title')}
        </Typography>
        <Typography variant="body1" sx={{ color: colors.text.secondary, mb: 4 }}>
          {t('notFound.message')}
        </Typography>
        <Button
          variant="contained"
          onClick={handleGoHome}
          sx={{
            bgcolor: colors.primary.main,
            '&:hover': {
              bgcolor: colors.primary.dark,
            },
          }}
        >
          {t('notFound.backToHome')}
        </Button>
      </Paper>
    </Box>
  );
};

export default NotFound;
