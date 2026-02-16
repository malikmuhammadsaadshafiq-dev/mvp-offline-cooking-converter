import React, { useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  withSequence,
  runOnJS
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface ToastProps {
  message: string;
  visible: boolean;
  onHide: () => void;
  type?: 'success' | 'error' | 'info';
}

export const Toast: React.FC<ToastProps> = ({ message, visible, onHide, type = 'success' }) => {
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  const hideToast = useCallback(() => {
    onHide();
  }, [onHide]);

  useEffect(() => {
    if (visible) {
      translateY.value = withSequence(
        withTiming(0, { duration: 300 }),
        withTiming(0, { duration: 2000 }),
        withTiming(-100, { duration: 300 }, () => {
          runOnJS(hideToast)();
        })
      );
      opacity.value = withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(1, { duration: 2000 }),
        withTiming(0, { duration: 300 })
      );
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const getBackgroundColor = () => {
    switch (type) {
      case 'success': return 'rgba(34, 211, 238, 0.95)';
      case 'error': return 'rgba(236, 72, 153, 0.95)';
      case 'info': return 'rgba(168, 85, 247, 0.95)';
      default: return 'rgba(34, 211, 238, 0.95)';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { backgroundColor: getBackgroundColor() }, animatedStyle]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    zIndex: 1000,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  text: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'JetBrainsMono_700Bold',
  },
});