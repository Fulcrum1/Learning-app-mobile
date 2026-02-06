import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { useColor } from "@/hooks/useColor";
import { Text } from "@/components/ui/text";
import LanguageButton from "@/components/LanguageButton";

export default function ParametersLayout() {
  const theme = useColorScheme();
  const text = useColor("text");
  const background = useColor("background");

  return (
    <Stack
      screenOptions={{
        headerLargeTitle: false,
        headerTransparent: false,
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
          headerTitle: () => <Text variant="heading">Parameters</Text>,
          headerRight: () => <LanguageButton />,
          headerShown: true,
        }}
      />
    </Stack>
  );
}
