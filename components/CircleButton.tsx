import { useTheme } from '@/context';
import { FC } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface CircleButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  size?: number; // Optional size prop
}

export const CircleButton: FC<CircleButtonProps> = ({
  onPress,
  children,
  disabled = false,
  size = 56, // Default size
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    // Shadow container - handles shadow only
    shadowContainer: {
      width: size,
      height: size,
      borderRadius: size / 2, // Perfect circle
      margin: 8, // Space for shadow
      // iOS Shadow Properties
      shadowColor: colors.tint, // Use black for consistent shadows
      shadowOffset: {
        width: 2,
        height: 8,
      },
      shadowOpacity: 0.25,
      shadowRadius: 6,
      // Android Shadow Property
      elevation: 8,
    },
    // Button container - handles visual appearance
    buttonContainer: {
      width: size,
      height: size,
      borderRadius: size / 2, // Perfect circle
      backgroundColor: colors.primary500,
      overflow: 'hidden', // ✅ This clips the inner content but not the shadow
    },
    innerContainer: {
      flex: 1,
      justifyContent: 'center', // Center content vertically
      alignItems: 'center', // Center content horizontally
    },
    buttonText: {
      color: colors.text,
      fontSize: size > 50 ? 20 : 16, // Scale font size with button size
      textAlign: 'center',
      fontWeight: 'bold',
    },
    pressed: {
      opacity: 0.75,
    },
  });

  return (
    <View style={styles.shadowContainer}>
      <View style={styles.buttonContainer}>
        <Pressable
          onPress={onPress}
          disabled={disabled}
          style={({ pressed }) => [
            styles.innerContainer,
            pressed ? styles.pressed : null,
          ]}
          android_ripple={{ color: colors.primary400 }}
        >
          <Text style={styles.buttonText}>{children}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default CircleButton;
