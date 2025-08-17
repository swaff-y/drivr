import DangerButton from '@/components/DangerButton';
import GradientLayout from '@/components/GradientLayout';
import { Input } from '@/components/Input';
import StyledView from '@/components/StyledView';
import SuccessButton from '@/components/SuccessButton';
import { useTheme } from '@/context';
import { FC } from 'react';
import { Text, View } from 'react-native';

const Page1Screen: FC = () => {
  const { colors } = useTheme();

  return (
    <GradientLayout>
      <Text
        style={{ color: colors.freeText, textAlign: 'center', marginTop: 50 }}
      >
        Page 1 Content
      </Text>
      <StyledView style={{ alignItems: 'center' }}>
        <Input />
        <View style={{ flexDirection: 'row' }}>
          <SuccessButton onPress={() => console.log('Success Button Pressed!')}>
            Submit
          </SuccessButton>
          <DangerButton onPress={() => console.log('Danger Button Pressed!')}>
            Cancel
          </DangerButton>
        </View>
      </StyledView>
    </GradientLayout>
  );
};

export default Page1Screen;
