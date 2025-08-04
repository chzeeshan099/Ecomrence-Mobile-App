import { useEffect } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { FurniLogo } from "./FurniLogo";

interface ShimmeringLogoProps {
  size?: "small" | "medium" | "large";
  style?: object;
}

export function ShimmeringLogo({ size = "large", style }: ShimmeringLogoProps) {
  // Animation values
  const shimmerValue = new Animated.Value(0);
  const scaleValue = new Animated.Value(0.98);

  useEffect(() => {
    // Set up shimmer animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerValue, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerValue, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Set up subtle pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 1.02,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 0.98,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Interpolate shimmer opacity
  const shimmerOpacity = shimmerValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.3, 0],
  });

  return (
    <View style={[styles.container, style]}>
      {/* Shimmer overlay */}
      <Animated.View
        style={[
          styles.shimmer,
          {
            opacity: shimmerOpacity,
          },
        ]}
      />

      {/* Logo with subtle pulsing */}
      <Animated.View
        style={{
          transform: [{ scale: scaleValue }],
        }}
      >
        <FurniLogo size={size} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
  },
  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FDB84D",
    borderRadius: 12,
    zIndex: 1,
  },
});
