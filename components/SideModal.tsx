import { useTheme } from '@/context';
import { FC, useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  SafeAreaView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SideModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  widthPercentage?: number; // Default 70%
}

export const SideModal: FC<SideModalProps> = ({
  visible,
  onClose,
  children,
  widthPercentage = 70,
}) => {
  const { colors } = useTheme();
  const MODAL_WIDTH = (SCREEN_WIDTH * widthPercentage) / 100;
  const slideAnim = useRef(new Animated.Value(-MODAL_WIDTH)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -MODAL_WIDTH,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, MODAL_WIDTH]);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <TouchableWithoutFeedback onPress={() => {}}>
            <Animated.View
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: MODAL_WIDTH,
                backgroundColor: colors.background,
                transform: [{ translateX: slideAnim }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 0 },
                shadowOpacity: 0.25,
                shadowRadius: 10,
                elevation: 16,
              }}
            >
              <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default SideModal;
