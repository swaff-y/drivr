import { useTheme } from '@/context';
import { FC } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ButtonProps {
  backgroundColor: string;
  rippleColor: string;
  textColor: string;
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const Button: FC<ButtonProps> = ({
  backgroundColor,
  rippleColor,
  textColor,
  onPress,
  children,
  disabled = false,
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    // Shadow container - handles shadow only
    shadowContainer: {
      flex: 1,
      borderRadius: 28,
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
      borderRadius: 28,
      backgroundColor: backgroundColor,
      overflow: 'hidden', // ✅ This clips the inner content but not the shadow
    },
    innerContainer: {
      paddingVertical: 8,
      paddingHorizontal: 16,
    },
    buttonText: {
      color: textColor,
      fontSize: 16,
      textAlign: 'center',
    },
    pressed: {
      opacity: 0.2,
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
          android_ripple={{ color: rippleColor }}
        >
          <Text style={styles.buttonText}>{children}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Button;
