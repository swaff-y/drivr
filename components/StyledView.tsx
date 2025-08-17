import { useTheme } from '@/context';
import React, { FC } from 'react';
import { StyleSheet, View } from 'react-native';

interface StyledViewProps {
  children: React.ReactNode;
  style?: any;
}

export const StyledView: FC<StyledViewProps> = ({ children, style }) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 10,
      padding: 16,
      ...style,
    },
    shadowContainer: {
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
  });

  return (
    <View style={styles.shadowContainer}>
      <View style={styles.container}>{children}</View>
    </View>
  );
};

export default StyledView;
