import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { useColor } from "@/hooks/useColor";
import { Text } from "@/components/ui/text";
import LanguageButton from "@/components/LanguageButton";
import { View } from "react-native";

export default function HomeLayout() {
  const theme = useColorScheme();
  const text = useColor("text");
  const background = useColor("background");

  return (
  <Stack
    screenOptions={{
      headerLargeTitle: false,
      headerTransparent: false, // ← Désactive la transparence
      headerTintColor: text,
      headerBlurEffect: isLiquidGlassAvailable()
        ? undefined
        : theme === "dark"
          ? "systemMaterialDark"
          : "systemMaterialLight",
      headerStyle: {
        backgroundColor: isLiquidGlassAvailable()
          ? "transparent"
          : background,
      },
    }}
  >
    <Stack.Screen
      name="index"
      options={{
        headerTitle: () => <Text variant="heading">Dashboard</Text>,
        headerRight: () => <LanguageButton />,
      }}
    />
  </Stack>
);
}
