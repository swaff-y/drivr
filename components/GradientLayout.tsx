import { useTheme } from '@/context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FC, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CircleButton } from './CircleButton';
import SideModal from './SideModal';

interface GradientLayoutProps {
  children: React.ReactNode;
}

export const GradientLayout: FC<GradientLayoutProps> = ({ children }) => {
  const { colors, isDark, setMode } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    setMode('dark'); // Safe to call here
  }, []);

  return (
    <LinearGradient
      colors={[
        colors.primary200,
        colors.primary300,
        colors.primary400,
        colors.primary500,
      ]}
      locations={[0, 0.8, 0.9, 1]}
      style={styles.container}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Main Content */}
      {children}

      {/* Floating Button - positioned absolutely */}
      <View style={styles.floatingButtonContainer}>
        <CircleButton size={40} onPress={() => setModalVisible(true)}>
          ☰
        </CircleButton>
      </View>

      <SideModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <Pressable
          style={{ paddingLeft: 30, marginVertical: 15 }}
          onPress={() => {
            setModalVisible(false); // Close modal first
            router.push('/');
          }}
        >
          <Text style={{ color: colors.freeText }}>Home</Text>
        </Pressable>
        <Pressable
          style={{ paddingLeft: 30, marginVertical: 15 }}
          onPress={() => {
            setModalVisible(false); // Close modal first
            router.push('/page1');
          }}
        >
          <Text style={{ color: colors.freeText }}>Page 1</Text>
        </Pressable>
      </SideModal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floatingButtonContainer: {
    position: 'absolute',
    top: 45, // Account for status bar + some padding
    left: 20,
    zIndex: 1000, // Ensure it floats above other content
    // Optional: Add shadow for floating effect
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default GradientLayout;
