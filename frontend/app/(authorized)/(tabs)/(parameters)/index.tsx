import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useColor } from "@/hooks/useColor";
import WordsScreen from "./words";
import WordsClaudeScreen from "./wordsClaude";
import ProfileScreen from "./profile";

const Tab = createMaterialTopTabNavigator();

export default function ParametersTabs() {
  const primary = useColor("primary");
  const foreground = useColor("foreground");
  const background = useColor("background");

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: background,
        },
        tabBarActiveTintColor: foreground,
        tabBarInactiveTintColor: primary,
        tabBarIndicatorStyle: {
          backgroundColor: foreground,
        },
      }}
    >
      <Tab.Screen
        name="Words"
        component={WordsScreen}
      />
      <Tab.Screen
        name="WordsClaude"
        component={WordsClaudeScreen}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}