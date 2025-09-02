import { MD3DarkTheme, MD3Theme } from "react-native-paper";

const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#d5d5d5',
    onPrimary: '#1A1B21',
    primaryContainer: '#131d3e',
    onPrimaryContainer: '#D3E3FD',
    
    secondary: '#131d3e',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#1F2947',
    onSecondaryContainer: '#DAE2F9',
    
    background: '#131d3e',
    onBackground: '#E3E2E9',
    
    surface: '#131d3e',
    onSurface: '#E3E2E9',
    surfaceVariant: '#44464F',
    onSurfaceVariant: '#C4C6D0',
  },
  roundness: 12,
};

export default darkTheme;
