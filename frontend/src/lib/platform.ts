// Platform detection and utilities
export const Platform = {
  OS: (() => {
    if (typeof window === 'undefined') return 'node';
    
    
    if (navigator.userAgent.match(/iPhone|iPad|iPod/i)) return 'ios';
    if (navigator.userAgent.match(/Android/i)) return 'android';
    return 'web';
  })(),

  isWeb: () => Platform.OS === 'web',
  isMobile: () => ['ios', 'android'].includes(Platform.OS),
  isDesktop: () => Platform.OS === 'desktop',
  isIOS: () => Platform.OS === 'ios',
  isAndroid: () => Platform.OS === 'android',

  select: <T>(config: {
    web?: T;
    ios?: T;
    android?: T;
    desktop?: T;
    default: T;
  }): T => {
    return config[Platform.OS as keyof typeof config] ?? config.default;
  },
};

// Platform-specific imports



export const importReactNative = async () => {
  if (Platform.isMobile()) {
    return await import('react-native');
  }
  return null;
};