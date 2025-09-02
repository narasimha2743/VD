import { MD3LightTheme, MD3Theme } from "react-native-paper";

const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#131d3e',
    onPrimary: '#FFFFFF',
    primaryContainer: '#D3E3FD',
    onPrimaryContainer: '#001B3E',
    
    secondary: '#d5d5d5',
    onSecondary: '#1A1B21',
    secondaryContainer: '#F0F0F0',
    onSecondaryContainer: '#2C2C2C',
    
    background: '#FFFFFF',
    onBackground: '#1A1B21',
    
    surface: '#FFFFFF',
    onSurface: '#1A1B21',
    surfaceVariant: '#E1E2EC',
    onSurfaceVariant: '#44464F',
  },
  roundness: 12,
};

export default lightTheme;
