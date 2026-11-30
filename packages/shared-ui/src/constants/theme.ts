export const THEME_COLORS = {
  primary: '#F29188',       // Coral "Por Elas"
  primaryDark: '#D97268',   // Coral escuro
  secondary: '#6FA67B',     // Verde Sálvia "Projeto / A flor mais bela"
  secondaryDark: '#568761', // Verde Sálvia escuro
  success: '#6FA67B',       // Verde Sálvia (resolve o erro do augmentColor no MUI)
  warning: '#E59866',       // Âmbar quente suave
  error: '#D9534F',         // Vermelho suave
  info: '#6C9BB8',          // Azul suave
  earth: '#8C5A40',         // Terracota acolhedor
  background: '#FDFBF9',    // Off-white quente
  paper: '#FFFFFF',
  textPrimary: '#3D2B24',   // Marrom profundo suave
  textSecondary: '#75635C',
} as const;

export const THEME_FONTS = {
  heading: 'var(--font-playfair), serif',
  body: 'var(--font-inter), "Roboto", sans-serif',
} as const;

export const THEME_SIZES = {
  borderRadius: 16,
  cardBorderWidth: '8px',
} as const;