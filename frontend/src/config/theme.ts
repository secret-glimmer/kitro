import { createTheme } from '@mui/material/styles';
import { colors } from '@constants/colors';

export const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary.main,
      light: colors.primary.light,
      dark: colors.primary.dark,
    },
    secondary: {
      main: colors.primary.main,
    },
    background: {
      default: colors.background.default,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
  },
  typography: {
    fontFamily: '"ABC Favorit Regular", sans-serif',
    allVariants: {
      color: colors.text.primary,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
  },
});
