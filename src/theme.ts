import { createTheme } from '@mui/material/styles';
import { TypographyStyleOptions } from '@mui/material/styles/createTypography';

export const CONTAINER_WIDTH = 1120;
export const SPACER = 8;

/** ~70px at htmlFontSize 10 — matches slim Soma header */
export const HEADER_HEIGHT = '7rem';
/** ~65px on smaller viewports */
export const HEADER_HEIGHT_MD = '6.5rem';

export const somaColors = {
  cream: '#F7F3EE',
  creamDeep: '#EBE6DC',
  stone: '#D4CEC3',
  ink: '#1D1D1B',
  inkMuted: '#5C5852',
  inkSoft: '#8C8C8C',
  white: '#FDFCFA',
  line: 'rgba(29, 29, 27, 0.08)',
  accent: '#3D3A36',
};

interface ColorConfigInterface {
  headlineColor: string;
  textColor: string;
  backgroundColor: string;
  buttonColor: 'primary' | 'secondary';
}

const colorConfigs: { [key: string]: ColorConfigInterface } = {
  'palette-1. White (#FFFFFF)': {
    headlineColor: somaColors.ink,
    textColor: somaColors.inkMuted,
    backgroundColor: somaColors.cream,
    buttonColor: 'primary',
  },
  'palette-7. Black (#000000)': {
    headlineColor: somaColors.white,
    textColor: 'rgba(253, 252, 250, 0.78)',
    backgroundColor: somaColors.ink,
    buttonColor: 'secondary',
  },
  'palette-2. White Smoke (#FCFCFC)': {
    headlineColor: somaColors.ink,
    textColor: somaColors.inkMuted,
    backgroundColor: somaColors.creamDeep,
    buttonColor: 'primary',
  },
  'palette-3. Light Gray (#F4F4F4)': {
    headlineColor: somaColors.ink,
    textColor: somaColors.inkMuted,
    backgroundColor: somaColors.creamDeep,
    buttonColor: 'primary',
  },
  'palette-4. Gray (#EAEAEA)': {
    headlineColor: somaColors.ink,
    textColor: somaColors.inkMuted,
    backgroundColor: somaColors.stone,
    buttonColor: 'primary',
  },
  'palette-5. Steel Gray (#BBBBBB)': {
    headlineColor: somaColors.ink,
    textColor: somaColors.inkMuted,
    backgroundColor: somaColors.stone,
    buttonColor: 'primary',
  },
  'palette-6. Dark Gray (#797979)': {
    headlineColor: somaColors.white,
    textColor: 'rgba(253, 252, 250, 0.85)',
    backgroundColor: somaColors.accent,
    buttonColor: 'secondary',
  },
};

export const getColorConfigFromPalette = (palette: string): ColorConfigInterface => {
  if (colorConfigs[`palette-${palette}`] === undefined) {
    return colorConfigs['palette-1. White (#FFFFFF)'];
  }

  return colorConfigs[`palette-${palette}`];
};

const somaTheme = createTheme({
  spacing: SPACER,
  typography: {
    fontFamily: `'Jost', 'Futura', 'Century Gothic', 'Trebuchet MS', sans-serif`,
    htmlFontSize: 10,
    fontWeightLight: 200,
    fontWeightRegular: 300,
    fontWeightMedium: 400,
    caption: {
      fontSize: '1.1rem',
      fontWeight: 400,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: somaColors.inkSoft,
    } as TypographyStyleOptions & {
      letterSpacing: string;
      textTransform: string;
      color: string;
    },
  },
  palette: {
    text: {
      primary: somaColors.ink,
      secondary: somaColors.inkMuted,
    },
    primary: {
      main: somaColors.ink,
      contrastText: somaColors.white,
    },
    secondary: {
      main: somaColors.cream,
      contrastText: somaColors.ink,
    },
    background: {
      default: somaColors.cream,
      paper: somaColors.creamDeep,
    },
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: somaColors.cream,
          color: somaColors.ink,
          boxShadow: 'none',
          borderBottom: `1px solid ${somaColors.line}`,
        },
      },
      defaultProps: {
        elevation: 0,
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: `${HEADER_HEIGHT_MD} !important`,
          paddingLeft: '2.4rem',
          paddingRight: '2.4rem',
          '@media (min-width: 900px)': {
            minHeight: `${HEADER_HEIGHT} !important`,
          },
        },
        gutters: {
          '@media (min-width: 600px)': {
            paddingLeft: '2.4rem',
            paddingRight: '2.4rem',
          },
          '@media (min-width: 1280px)': {
            paddingLeft: '3.2rem',
            paddingRight: '3.2rem',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: somaColors.inkMuted,
        },
        underlineHover: {
          '&:hover': {
            textDecoration: 'underline',
            color: somaColors.ink,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          textDecoration: 'none',
          boxShadow: 'none',
          fontSize: '1.2rem',
          lineHeight: 1.4,
          fontWeight: 400,
          letterSpacing: '0.12em',
          borderRadius: 0,
          transition: 'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
        },
        contained: {
          boxShadow: 'none',
          padding: '1.35rem 2rem',

          '&:hover, &:focus': {
            boxShadow: 'none',
            transform: 'none',
          },
        },
        containedPrimary: {
          backgroundColor: somaColors.ink,
          color: somaColors.cream,
          '&:hover, &:focus': {
            backgroundColor: somaColors.accent,
          },
        },
        containedSecondary: {
          backgroundColor: somaColors.white,
          color: somaColors.ink,
          '&:hover, &:focus': {
            backgroundColor: somaColors.creamDeep,
          },
        },
        outlined: {
          padding: '1.35rem 2rem',
          borderColor: somaColors.ink,
          color: somaColors.ink,
          '&:hover, &:focus': {
            backgroundColor: somaColors.ink,
            color: somaColors.cream,
            borderColor: somaColors.ink,
            transform: 'none',
          },
        },
        outlinedPrimary: {
          borderColor: somaColors.ink,
        },
        containedSizeSmall: {
          fontSize: '1.1rem',
          padding: '1rem 1.6rem',
        },
        text: {
          padding: 0,
          letterSpacing: '0.12em',

          '&:hover, &:focus': {
            backgroundColor: 'transparent',
            transform: 'none',
            color: somaColors.ink,
          },
        },
        textPrimary: {
          color: somaColors.inkMuted,
          '&:hover, &:focus': {
            backgroundColor: 'transparent',
            color: somaColors.ink,
          },
        },
        textSecondary: {
          '&:hover, &:focus': {
            backgroundColor: 'transparent',
          },
        },
        textSizeSmall: {
          fontSize: '1.1rem',
          padding: 0,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-input': {
            padding: `1.35rem 1.4rem`,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: somaColors.creamDeep,
          borderRadius: 0,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          fontSize: '10px',
          minHeight: '100%',
        },
        body: {
          minHeight: '100%',
          backgroundColor: somaColors.cream,
          color: somaColors.inkMuted,
          fontWeight: 300,
          WebkitFontSmoothing: 'antialiased',
          '.is-scroll-locked': {
            overflow: 'hidden',
          },
          '#__next': {
            display: 'flex',
            flexDirection: 'column',
          },
        },
      },
    },
  },
});

somaTheme.typography.body1 = {
  ...somaTheme.typography.body1,
  fontSize: '1.7rem',
  lineHeight: 1.65,
  fontWeight: 300,
  color: somaColors.inkMuted,
};
somaTheme.typography.body2 = {
  ...somaTheme.typography.body2,
  fontSize: '1.6rem',
  lineHeight: 1.65,
  fontWeight: 300,
  color: somaColors.inkMuted,
};

somaTheme.typography.h1 = {
  ...somaTheme.typography.h1,
  fontSize: '5.2rem',
  lineHeight: 1.12,
  fontWeight: 200,
  letterSpacing: '0.02em',
  color: somaColors.ink,
};
somaTheme.typography.h2 = {
  ...somaTheme.typography.h2,
  fontSize: '3.5rem',
  lineHeight: 1.2,
  fontWeight: 200,
  color: somaColors.ink,
};
somaTheme.typography.h3 = {
  ...somaTheme.typography.h3,
  fontSize: '2.4rem',
  lineHeight: 1.25,
  fontWeight: 300,
  letterSpacing: '0.04em',
  color: somaColors.ink,
};
somaTheme.typography.h4 = {
  ...somaTheme.typography.h4,
  fontSize: '2rem',
  lineHeight: 1.3,
  fontWeight: 300,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: somaColors.ink,
};
somaTheme.typography.h5 = {
  ...somaTheme.typography.h5,
  fontSize: '1.8rem',
  lineHeight: 1.35,
  fontWeight: 400,
  color: somaColors.ink,
};
somaTheme.typography.h6 = {
  ...somaTheme.typography.h6,
  fontSize: '1.6rem',
  lineHeight: 1.4,
  fontWeight: 400,
  color: somaColors.ink,
};

somaTheme.mixins.toolbar = {
  ...somaTheme.mixins.toolbar,
  minHeight: HEADER_HEIGHT_MD,
  '@media (min-width:900px)': {
    minHeight: HEADER_HEIGHT,
  },
};

export default somaTheme;
