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

  console.log('colors:', colors.secondaryButtonText);

  return (
    <Button
      onPress={onPress}
      disabled={disabled}
      backgroundColor={colors.primary400}
      rippleColor={colors.primary300}
      textColor={colors.secondaryButtonText}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
