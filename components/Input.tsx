import { useTheme } from '@/context';
import React, { FC } from 'react';
import { StyleSheet, TextInput } from 'react-native';

interface InputProps {
  placeholder?: string;
  value?: string;
  handleInputChange?: (text: string) => void;
}

export const Input: FC<InputProps> = ({
  placeholder,
  value,
  handleInputChange,
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    input: {
      height: 50,
      borderBottomColor: colors.primary200,
      borderBottomWidth: 3,
      color: colors.primary200,
      fontSize: 32,
      marginVertical: 8,
      fontWeight: 'bold',
      textAlign: 'center',
      backgroundColor: colors.primary500,
      borderRadius: 6,
      width: 140,
    },
  });
  return (
    <TextInput
      style={styles.input}
      keyboardType="numeric"
      maxLength={7}
      autoCapitalize="none"
      autoCorrect={false}
      value={value?.toString()}
      onChangeText={handleInputChange}
    />
  );
};
