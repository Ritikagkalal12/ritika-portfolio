import { Platform } from 'react-native';

export const THEMES = {
  dark: { bg: '#0f1520', card: '#161e2c', ink: '#e9edf4', mut: '#9da8ba', line: '#273145', acc: '#8fb0e3', soft: '#1b2536' },
  light: { bg: '#f7f8fa', card: '#ffffff', ink: '#172033', mut: '#5a6478', line: '#e1e5ec', acc: '#2f5597', soft: '#edf1f7' },
};

export const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });
export const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });
