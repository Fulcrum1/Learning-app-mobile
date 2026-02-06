"use server";

import { BACKEND_URL } from "./constants";
import { createSession } from "./session";
import { FormState, registerFormSchema, loginFormSchema } from "./authType";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const register = async (
  state: FormState,
  formData: FormData,
): Promise<FormState> => {
  const validatedData = registerFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    // confirmPassword: formData.get("confirmPassword"),
    language: formData.get("language"),
  });
  console.log({ validatedData });
  if (!validatedData.success) {
    return {
      error: validatedData.error.flatten().fieldErrors,
    };
  }

  const response = await fetch(`${BACKEND_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(validatedData.data),
  });

  if (response.ok) {
    return { message: "Registration successful" };
  } else {
    console.log(response);
    return {
      message:
        response.status === 409
          ? "Email already exists"
          : "Something went wrong",
    };
  }
};
export const login = async (formData: FormData) => {
  try {
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });
    if (response.ok) {
      const result = await response.json();

      await AsyncStorage.setItem("@token", result.token);
      await AsyncStorage.setItem("@user", JSON.stringify(result.user));
    //   await createSession({
    //     user: {
    //       id: result.id,
    //       email: result.email,
    //       name: result.name,
    //     },
    //     accessToken: result.token,
    //   });

      return { success: true };
    } else {
      return {
        message:
          response.status === 401 || response.status === 409
            ? "Email ou mot de passe invalide"
            : "Une erreur est survenue",
      };
    }
  } catch (error) {
    console.error("Erreur réseau:", error);
    return {
      message: "Impossible de se connecter au serveur",
    };
  }
};
