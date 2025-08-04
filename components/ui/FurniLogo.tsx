import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface FurniLogoProps {
  size?: "small" | "medium" | "large";
  showIcon?: boolean;
  style?: object;
}

export function FurniLogo({
  size = "medium",
  showIcon = true,
  style,
}: FurniLogoProps) {
  const primaryColor = "#FDB84D"; // Main brand color
  const secondaryColor = "#C87E0E"; // Darker shade for depth

  // Size configurations
  const sizeConfig = {
    small: {
      container: { height: 40 },
      text: { fontSize: 20 },
      iconSize: 22,
    },
    medium: {
      container: { height: 60 },
      text: { fontSize: 30 },
      iconSize: 32,
    },
    large: {
      container: { height: 80 },
      text: { fontSize: 40 },
      iconSize: 44,
    },
  };

  const selectedSize = sizeConfig[size];

  return (
    <View style={[styles.container, selectedSize.container, style]}>
      {showIcon && (
        <View style={styles.iconContainer}>
          <Ionicons
            name="cube"
            size={selectedSize.iconSize}
            color={secondaryColor}
            style={styles.backIcon}
          />
          <Ionicons
            name="cube-outline"
            size={selectedSize.iconSize}
            color={primaryColor}
            style={styles.frontIcon}
          />
        </View>
      )}
      <View style={styles.textContainer}>
        <Text style={[styles.text, selectedSize.text, { color: primaryColor }]}>
          Furni
          <Text
            style={[styles.text, selectedSize.text, { color: secondaryColor }]}
          >
            Store
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    position: "relative",
    marginRight: 8,
  },
  backIcon: {
    position: "absolute",
    transform: [{ translateX: 4 }, { translateY: 4 }],
  },
  frontIcon: {
    position: "absolute",
  },
  textContainer: {
    marginLeft: 10, // Space between icon and text
  },
  text: {
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});
