import { ThemeProvider } from '@/context';
import { Stack } from 'expo-router';
import { FC } from 'react';

export const RootLayout: FC = () => {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: 'Thunder App', headerShown: false }}
        />
        <Stack.Screen
          name="page1"
          options={{ title: 'Page 1', headerShown: false }}
        />
      </Stack>
    </ThemeProvider>
  );
};

export default RootLayout;
