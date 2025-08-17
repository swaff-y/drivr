import { Button } from '@/components/Button';
import { useTheme } from '@/context';
import { FC } from 'react';

interface SuccessButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const SuccessButton: FC<SuccessButtonProps> = ({
  onPress,
  children,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <Button
      onPress={onPress}
      disabled={disabled}
      backgroundColor={colors.successButtonBackground}
      rippleColor={colors.primary400}
      textColor={colors.successButtonText}
    >
      {children}
    </Button>
  );
};

export default SuccessButton;
