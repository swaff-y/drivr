import { Button } from '@/components/Button';
import { useTheme } from '@/context';
import { FC } from 'react';

interface PrimaryButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const PrimaryButton: FC<PrimaryButtonProps> = ({
  onPress,
  children,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <Button
      onPress={onPress}
      disabled={disabled}
      backgroundColor={colors.primary500}
      rippleColor={colors.primary400}
      textColor={colors.text}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
