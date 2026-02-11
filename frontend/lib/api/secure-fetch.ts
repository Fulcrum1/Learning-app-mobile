import AsyncStorage from "@react-native-async-storage/async-storage";
import { BACKEND_URL } from "../constants";
const BASE_URL = BACKEND_URL + "/api";

interface methods {
  method: "GET" | "POST" | "PUT" | "DELETE";
}

export async function secureFetch(endpoint: string, options: RequestInit = {}) {
  const token = await AsyncStorage.getItem("@token");

  if (!token) {
    throw new Error("No token found");
  }

  const accessToken = JSON.parse(token).accessToken;
  const userId = JSON.parse(token).user.id;

  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  const response = await fetch(`${BASE_URL}${endpoint}&user_id=${userId}`, {
    ...options,
  });

  if (response.status === 401) {
    await AsyncStorage.removeItem("@token");
    throw new Error("Session expired");
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}
