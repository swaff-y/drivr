import { Button } from '@/components/Button';
import { useTheme } from '@/context';
import { FC } from 'react';

interface DangerButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const DangerButton: FC<DangerButtonProps> = ({
  onPress,
  children,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <Button
      onPress={onPress}
      disabled={disabled}
      backgroundColor={colors.dangerButtonBackground}
      rippleColor={colors.primary400}
      textColor={colors.dangerButtonText}
    >
      {children}
    </Button>
  );
};

export default DangerButton;
