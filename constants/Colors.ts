const tintColorLight = '#007AFF';
const tintColorDark = '#3F9FFF';

export const Colors = {
  light: {
    text: '#1C1C1E',
    textSecondary: '#666668',
    background: '#F2F2F7',
    card: '#FFFFFF',
    tint: tintColorLight,
    icon: '#8E8E93',
    tabIconDefault: '#AEAEB2',
    tabIconSelected: tintColorLight,
    border: '#E5E5EA',
    error: '#FF3B30',
    warning: '#FF9500',
    success: '#34C759',
    notification: '#FF3B30',
    emergency: {
      high: '#FF3B30',
      medium: '#FF9500',
      low: '#007AFF',
      bg: '#FFFFFF',
    }
  },
  dark: {
    text: '#F2F2F7',
    textSecondary: '#8E8E93',
    background: '#000000',
    card: '#1C1C1E',
    tint: tintColorDark,
    icon: '#98989D',
    tabIconDefault: '#636366',
    tabIconSelected: tintColorDark,
    border: '#38383A',
    error: '#FF453A',
    warning: '#FF9F0A',
    success: '#30D158',
    notification: '#FF453A',
    emergency: {
      high: '#FF453A',
      medium: '#FF9F0A',
      low: '#0A84FF',
      bg: '#1C1C1E',
    }
  },
};
