import GradientLayout from '@/components/GradientLayout';
import { Input } from '@/components/Input';
import PrimaryButton from '@/components/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton';
import StyledView from '@/components/StyledView';
import { useTheme } from '@/context';
import { FC } from 'react';
import { Text, View } from 'react-native';

const HomeScreen: FC = () => {
  const { colors } = useTheme();

  return (
    <GradientLayout>
      <Text
        style={{ color: colors.freeText, textAlign: 'center', marginTop: 50 }}
      >
        Welcome to the Thunder App!
      </Text>

      <StyledView style={{ alignItems: 'center' }}>
        <View>
          <Input />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <PrimaryButton onPress={() => console.log('Button Pressed!')}>
            Primary
          </PrimaryButton>
          <SecondaryButton onPress={() => console.log('Button Pressed!')}>
            Secondary
          </SecondaryButton>
        </View>
      </StyledView>
    </GradientLayout>
  );
};

export default HomeScreen;
