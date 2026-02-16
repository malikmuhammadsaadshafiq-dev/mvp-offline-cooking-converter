import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  withSequence
} from 'react-native-reanimated';

interface Props {
  children: string;
  style?: any;
  size?: number;
}

export const GlitchText: React.FC<Props> = ({ children, style, size = 24 }) => {
  const offsetX = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    offsetX.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 50 }),
        withTiming(-2, { duration: 50 }),
        withTiming(0, { duration: 50 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );

    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 50 }),
        withTiming(1, { duration: 50 }),
        withTiming(1, { duration: 3000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text style={[styles.text, { fontSize: size }, animatedStyle, style]}>
      {children}
    </Animated.Text>
  );
};

const styles = StyleSheet.create({
  text: {
    color: '#22d3ee',
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
    textShadowColor: 'rgba(34, 211, 238, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 1,
  },
});