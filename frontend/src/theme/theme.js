/**
 * Theme configuration for light and dark modes
 */

export const lightTheme = {
  mode: 'light',
  colors: {
    background: '#F5F5F5',
    surface: '#FFFFFF',
    primary: '#4A90D9',
    primaryDark: '#3A7BC8',
    secondary: '#6C757D',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    success: '#4CAF50',
    danger: '#F44336',
    warning: '#FF9800',
    completed: '#E8F5E9',
    completedText: '#2E7D32',
    modalOverlay: 'rgba(0, 0, 0, 0.5)',
    inputBackground: '#FAFAFA',
    shadow: '#000000',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E0E0E0',
    icon: '#757575',
    iconActive: '#4A90D9',
  },
};

export const darkTheme = {
  mode: 'dark',
  colors: {
    background: '#121212',
    surface: '#1E1E1E',
    primary: '#5BA3EC',
    primaryDark: '#4A90D9',
    secondary: '#9E9E9E',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#333333',
    success: '#66BB6A',
    danger: '#EF5350',
    warning: '#FFA726',
    completed: '#1B5E20',
    completedText: '#81C784',
    modalOverlay: 'rgba(0, 0, 0, 0.7)',
    inputBackground: '#2C2C2C',
    shadow: '#000000',
    tabBar: '#1E1E1E',
    tabBarBorder: '#333333',
    icon: '#9E9E9E',
    iconActive: '#5BA3EC',
  },
};

export const getTheme = (mode) => {
  return mode === 'dark' ? darkTheme : lightTheme;
};
