import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { Terminal } from "lucide-react-native";

import {
  SafeAreaView,
  SafeAreaProvider,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function HomeScreen() {
  const green = useColor("green");
  const muted = useColor("muted");

  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <Card>
        <View
          style={{
            gap: 8,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            variant="body"
            style={{
              fontWeight: "600",
            }}
          >
            Last Session
          </Text>
        </View>
      </Card>
      <Card>
        <View
          style={{
            gap: 8,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            variant="body"
            style={{
              fontWeight: "600",
            }}
          >
            Learned vocabulary
          </Text>
        </View>
      </Card>
      <Card>
        <View
          style={{
            gap: 8,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            variant="body"
            style={{
              fontWeight: "600",
            }}
          >
            Currently learning
          </Text>
        </View>
      </Card>
      <Card>
        <View
          style={{
            gap: 8,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            variant="body"
            style={{
              fontWeight: "600",
            }}
          >
            To learn
          </Text>
        </View>
      </Card>
      <Card>
        <View
          style={{
            gap: 8,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            variant="body"
            style={{
              fontWeight: "600",
            }}
          >
            Total
          </Text>
        </View>
      </Card>
    </SafeAreaView>
  );
}
