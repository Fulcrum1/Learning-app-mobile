import { View, Text, StyleSheet } from "react-native";
import { useColor } from "@/hooks/useColor";

export default function ProfileScreen() {
  const foreground = useColor("foreground");
  const background = useColor("background");

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <Text style={[styles.text, { color: foreground }]}>
        Profile Screen
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});