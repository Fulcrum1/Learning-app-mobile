import { useAuthSession } from "@/providers/auth-provider";
import Uuid from "expo-modules-core/src/uuid";
import { ReactNode, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { Input, GroupedInput, GroupedInputItem } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "expo-router";

import { Lock, Mail, Phone, Search } from "lucide-react-native";
import React from "react";

export default function Register(): ReactNode {
  const { signIn } = useAuthSession();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const register = async (): Promise<void> => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8080/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name,
          password,
        }),
      });

      const data = await response.json();
      console.log(data);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.content}>
            <Card>
              <CardHeader style={{ alignItems: "center" }}>
                <CardTitle>Register</CardTitle>
              </CardHeader>
              <CardContent>
                <View style={{ gap: 16 }}>
                  <Input
                    label="Email"
                    placeholder="john@example.com"
                    icon={Mail}
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    className="w-full"
                  />
                  <Input
                    label="Name"
                    placeholder="John Doe"
                    icon={Search}
                    keyboardType="default"
                    value={name}
                    onChangeText={setName}
                  />
                  <Input
                    label="Password"
                    placeholder="Enter password"
                    icon={Lock}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                  />
                </View>
              </CardContent>
              <CardFooter style={{ justifyContent: "center" }}>
                <View style={{ gap: 8 }}>
                  <Button onPress={register} disabled={isLoading}>
                    {isLoading ? "Loading..." : "Register"}
                  </Button>
                  <Text>
                    Already have an account?{" "}
                    <Link href="/login" asChild>
                      <Text style={{ color: "blue" }}>Sign in</Text>
                    </Link>
                  </Text>
                </View>
              </CardFooter>
            </Card>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
});
