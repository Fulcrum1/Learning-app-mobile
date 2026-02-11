import { useAuthSession } from "@/providers/auth-provider";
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
import { Link, router } from "expo-router";

import { Lock, Mail, Phone, Search } from "lucide-react-native";
import React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BACKEND_URL } from "@/lib/constants";

export default function Login(): ReactNode {
  const { signIn } = useAuthSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const login = async (): Promise<void> => {
    // setIsLoading(true);

    try {
      console.log("BACKEND_URL", BACKEND_URL);
      console.log("test");
      const test = await fetch(`${BACKEND_URL}/ping`);
      console.log("Test response", test);
      const response = await fetch(`${BACKEND_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      console.log("Login response", response);

      if (!response.ok) {
        throw new Error("Failed to login");
      }
    
      const data = await response.json();
      console.log("Login data", data);

      await AsyncStorage.setItem("@token", JSON.stringify({accessToken: data.token, user: data.user}));

      router.replace("/");

      // setIsLoading(false);
    } catch (error) {
      console.error(error);
      // setIsLoading(false);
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
                <CardTitle>Login</CardTitle>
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
                  <Button onPress={login} disabled={isLoading}>
                    {isLoading ? "Loading..." : "Login"}
                  </Button>
                  <Text>
                    Don't have an account?{" "}
                    <Link href="/register" asChild>
                      <Text style={{ color: "blue" }}>Sign up</Text>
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
