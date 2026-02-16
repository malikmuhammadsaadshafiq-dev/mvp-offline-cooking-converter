import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withRepeat,
  withTiming,
  useEffect
} from 'react-native-reanimated';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  glowColor?: string;
}

export const NeonCard: React.FC<Props> = ({ children, style, glowColor = '#22d3ee' }) => {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0.3);

  useEffect(() => {
    glow.value = withRepeat(
      withTiming(0.6, { duration: 2000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    shadowOpacity: glow.value,
    shadowRadius: 20,
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Animated.View 
      style={[
        styles.container, 
        { shadowColor: glowColor, borderColor: `${glowColor}80` },
        animatedStyle, 
        style
      ]}
      onTouchStart={handlePressIn}
      onTouchEnd={handlePressOut}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(17, 24, 39, 0.8)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
});