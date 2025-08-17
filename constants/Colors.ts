/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#000';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    primary500: '#e5e8e8',
    primary400: '#8d9797',
    primary300: '#4e545c',
    primary200: '#000401',
    text: '#000401',
    freeText: '#e5e8e8',
    secondaryButtonText: '#000401',
    background: '#4e545c',
    tint: tintColorLight,
    icon: '#8d9797',
    tabIconDefault: '#8d9797',
    tabIconSelected: tintColorLight,
  },
  dark: {
    primary200: '#e5e8e8',
    primary300: '#8d9797',
    primary400: '#4e545c',
    primary500: '#000401',
    text: '#e5e8e8',
    freeText: '#000401',
    secondaryButtonText: '#e5e8e8',
    background: '#4e545c',
    tint: tintColorDark,
    icon: '#4e545c',
    tabIconDefault: '#4e545c',
    tabIconSelected: tintColorDark,
  },
  common: {
    successButtonBackground: '#2b8410ff',
    successButtonText: '#ffffff',
    dangerButtonBackground: '#ff0000',
    dangerButtonText: '#ffffff',
  },
};
