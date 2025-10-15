export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    border: string;
    inputBackground: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'classic-ivory',
    name: 'Classic Ivory',
    description: 'Warm cream with dusty rose and muted gold accents',
    colors: {
      background: '#FBF8F3',
      foreground: '#3D424A',
      card: '#ffffff',
      cardForeground: '#3D424A',
      primary: '#3D424A',
      primaryForeground: '#FBF8F3',
      secondary: '#E8D5D5',
      secondaryForeground: '#3D424A',
      muted: '#F5F1ED',
      mutedForeground: '#6B7280',
      accent: '#D4A574',
      accentForeground: '#3D424A',
      border: 'rgba(61, 66, 74, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'midnight-romance',
    name: 'Midnight Romance',
    description: 'Deep navy with blush pink and champagne gold',
    colors: {
      background: '#F7F5F3',
      foreground: '#1A2332',
      card: '#ffffff',
      cardForeground: '#1A2332',
      primary: '#1A2332',
      primaryForeground: '#F7F5F3',
      secondary: '#F4E4E6',
      secondaryForeground: '#1A2332',
      muted: '#EDE9E6',
      mutedForeground: '#5A6B7D',
      accent: '#D4AF7A',
      accentForeground: '#1A2332',
      border: 'rgba(26, 35, 50, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'blush-sage',
    name: 'Blush & Sage',
    description: 'Soft pink with sage green and cream',
    colors: {
      background: '#FAF7F5',
      foreground: '#3E4C3D',
      card: '#ffffff',
      cardForeground: '#3E4C3D',
      primary: '#3E4C3D',
      primaryForeground: '#FAF7F5',
      secondary: '#E8C5C5',
      secondaryForeground: '#3E4C3D',
      muted: '#F2EDE9',
      mutedForeground: '#6B7469',
      accent: '#9CAF88',
      accentForeground: '#ffffff',
      border: 'rgba(62, 76, 61, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'monochrome',
    name: 'Monochrome Elegance',
    description: 'Pure black, white, and sophisticated greys',
    colors: {
      background: '#FAFAFA',
      foreground: '#171717',
      card: '#ffffff',
      cardForeground: '#171717',
      primary: '#171717',
      primaryForeground: '#FAFAFA',
      secondary: '#E5E5E5',
      secondaryForeground: '#171717',
      muted: '#F5F5F5',
      mutedForeground: '#737373',
      accent: '#525252',
      accentForeground: '#ffffff',
      border: 'rgba(23, 23, 23, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'lavender-dreams',
    name: 'Lavender Dreams',
    description: 'Soft lavender with cream and warm grey',
    colors: {
      background: '#F9F7FB',
      foreground: '#3D3845',
      card: '#ffffff',
      cardForeground: '#3D3845',
      primary: '#3D3845',
      primaryForeground: '#F9F7FB',
      secondary: '#E6DFF0',
      secondaryForeground: '#3D3845',
      muted: '#F2EEF5',
      mutedForeground: '#6B657A',
      accent: '#B4A5C7',
      accentForeground: '#ffffff',
      border: 'rgba(61, 56, 69, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'terracotta-sunset',
    name: 'Terracotta Sunset',
    description: 'Warm terracotta with cream and olive',
    colors: {
      background: '#FAF6F1',
      foreground: '#3A3428',
      card: '#ffffff',
      cardForeground: '#3A3428',
      primary: '#3A3428',
      primaryForeground: '#FAF6F1',
      secondary: '#E8DACE',
      secondaryForeground: '#3A3428',
      muted: '#F2EDE5',
      mutedForeground: '#6B6456',
      accent: '#C47B5C',
      accentForeground: '#ffffff',
      border: 'rgba(58, 52, 40, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'ocean-mist',
    name: 'Ocean Mist',
    description: 'Soft blues with seafoam and sandy beige',
    colors: {
      background: '#F6F9FA',
      foreground: '#2A3F47',
      card: '#ffffff',
      cardForeground: '#2A3F47',
      primary: '#2A3F47',
      primaryForeground: '#F6F9FA',
      secondary: '#D9E8EC',
      secondaryForeground: '#2A3F47',
      muted: '#EBF3F5',
      mutedForeground: '#5A6B73',
      accent: '#7BA5B1',
      accentForeground: '#ffffff',
      border: 'rgba(42, 63, 71, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold Luxe',
    description: 'Rose gold with champagne and charcoal',
    colors: {
      background: '#F9F6F4',
      foreground: '#3A3532',
      card: '#ffffff',
      cardForeground: '#3A3532',
      primary: '#3A3532',
      primaryForeground: '#F9F6F4',
      secondary: '#F0E6E0',
      secondaryForeground: '#3A3532',
      muted: '#F3EBE6',
      mutedForeground: '#6B6360',
      accent: '#C9A18F',
      accentForeground: '#ffffff',
      border: 'rgba(58, 53, 50, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'nordic-minimal',
    name: 'Nordic Minimal',
    description: 'Cool greys with ice blue and pristine white',
    colors: {
      background: '#F8F9FA',
      foreground: '#2D3748',
      card: '#ffffff',
      cardForeground: '#2D3748',
      primary: '#2D3748',
      primaryForeground: '#F8F9FA',
      secondary: '#E2E8F0',
      secondaryForeground: '#2D3748',
      muted: '#EDF2F7',
      mutedForeground: '#718096',
      accent: '#90B4CE',
      accentForeground: '#ffffff',
      border: 'rgba(45, 55, 72, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'desert-sand',
    name: 'Desert Sand',
    description: 'Warm beige with sand and soft terracotta',
    colors: {
      background: '#F9F6F0',
      foreground: '#3C372E',
      card: '#ffffff',
      cardForeground: '#3C372E',
      primary: '#3C372E',
      primaryForeground: '#F9F6F0',
      secondary: '#E8DFD1',
      secondaryForeground: '#3C372E',
      muted: '#F2EDE3',
      mutedForeground: '#6D6558',
      accent: '#BF9E7D',
      accentForeground: '#ffffff',
      border: 'rgba(60, 55, 46, 0.1)',
      inputBackground: '#ffffff',
    },
  },
  {
    id: 'midnight-garden',
    name: 'Midnight Garden',
    description: 'Deep charcoal with emerald and soft gold',
    colors: {
      background: '#1A1D23',
      foreground: '#E8E6E3',
      card: '#252930',
      cardForeground: '#E8E6E3',
      primary: '#E8E6E3',
      primaryForeground: '#1A1D23',
      secondary: '#2F3640',
      secondaryForeground: '#E8E6E3',
      muted: '#36383F',
      mutedForeground: '#9B9A97',
      accent: '#8B9556',
      accentForeground: '#E8E6E3',
      border: 'rgba(232, 230, 227, 0.1)',
      inputBackground: '#2F3640',
    },
  },
  {
    id: 'noir-elegance',
    name: 'Noir Elegance',
    description: 'Rich black with rose gold and cream',
    colors: {
      background: '#0D0D0D',
      foreground: '#F5F1EC',
      card: '#1C1C1C',
      cardForeground: '#F5F1EC',
      primary: '#F5F1EC',
      primaryForeground: '#0D0D0D',
      secondary: '#2A2A2A',
      secondaryForeground: '#F5F1EC',
      muted: '#2D2D2D',
      mutedForeground: '#A8A39E',
      accent: '#D4A574',
      accentForeground: '#0D0D0D',
      border: 'rgba(245, 241, 236, 0.1)',
      inputBackground: '#2A2A2A',
    },
  },
  {
    id: 'starlight-symphony',
    name: 'Starlight Symphony',
    description: 'Deep indigo with silver and lavender accents',
    colors: {
      background: '#0F1419',
      foreground: '#E8E9F3',
      card: '#1A1F2E',
      cardForeground: '#E8E9F3',
      primary: '#E8E9F3',
      primaryForeground: '#0F1419',
      secondary: '#2A2F40',
      secondaryForeground: '#E8E9F3',
      muted: '#252A38',
      mutedForeground: '#9CA3BD',
      accent: '#B8B5D6',
      accentForeground: '#0F1419',
      border: 'rgba(232, 233, 243, 0.1)',
      inputBackground: '#2A2F40',
    },
  },
  {
    id: 'velvet-twilight',
    name: 'Velvet Twilight',
    description: 'Deep burgundy with champagne and soft gold',
    colors: {
      background: '#1A0F14',
      foreground: '#F5F0EC',
      card: '#2A1D23',
      cardForeground: '#F5F0EC',
      primary: '#F5F0EC',
      primaryForeground: '#1A0F14',
      secondary: '#3A2B32',
      secondaryForeground: '#F5F0EC',
      muted: '#332128',
      mutedForeground: '#B5A39F',
      accent: '#C9A068',
      accentForeground: '#1A0F14',
      border: 'rgba(245, 240, 236, 0.1)',
      inputBackground: '#3A2B32',
    },
  },
  {
    id: 'moonlit-affair',
    name: 'Moonlit Affair',
    description: 'Deep slate blue with pearl and soft blue',
    colors: {
      background: '#0E1520',
      foreground: '#E9EDF5',
      card: '#1A2130',
      cardForeground: '#E9EDF5',
      primary: '#E9EDF5',
      primaryForeground: '#0E1520',
      secondary: '#2A3447',
      secondaryForeground: '#E9EDF5',
      muted: '#232D3F',
      mutedForeground: '#9BA8BD',
      accent: '#7C9CBF',
      accentForeground: '#0E1520',
      border: 'rgba(233, 237, 245, 0.1)',
      inputBackground: '#2A3447',
    },
  },
];

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  
  root.style.setProperty('--background', theme.colors.background);
  root.style.setProperty('--foreground', theme.colors.foreground);
  root.style.setProperty('--card', theme.colors.card);
  root.style.setProperty('--card-foreground', theme.colors.cardForeground);
  root.style.setProperty('--primary', theme.colors.primary);
  root.style.setProperty('--primary-foreground', theme.colors.primaryForeground);
  root.style.setProperty('--secondary', theme.colors.secondary);
  root.style.setProperty('--secondary-foreground', theme.colors.secondaryForeground);
  root.style.setProperty('--muted', theme.colors.muted);
  root.style.setProperty('--muted-foreground', theme.colors.mutedForeground);
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--accent-foreground', theme.colors.accentForeground);
  root.style.setProperty('--border', theme.colors.border);
  root.style.setProperty('--input-background', theme.colors.inputBackground);
  
  // Store in localStorage
  localStorage.setItem('selected-theme', theme.id);
}

export function getStoredTheme(): Theme {
  const storedThemeId = localStorage.getItem('selected-theme');
  const theme = themes.find(t => t.id === storedThemeId);
  return theme || themes[0];
}
