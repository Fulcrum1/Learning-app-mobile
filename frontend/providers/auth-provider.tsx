import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import {
  createContext,
  MutableRefObject,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface Token {
  accessToken: string;
  user: string;
}
const AuthContext = createContext<{
  signIn: (arg0: Token) => void;
  signOut: () => void;
  token: Token | null;
  isLoading: boolean;
}>({
  signIn: () => null,
  signOut: () => null,
  token: null,
  isLoading: true,
});

// Access the context as a hook
export function useAuthSession() {
  return useContext(AuthContext);
}

export default function AuthProvider({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const tokenRef = useRef<Token | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    (async (): Promise<void> => {
      const token = await AsyncStorage.getItem("@token");
      console.log("token", token);
      if (token) {
        console.log("true");
        tokenRef.current = JSON.parse(token);
      } else {
        console.log("false");
        router.replace("/login");
      }
      setIsLoading(false);
    })();
  }, []);

  const signIn = useCallback(async (token: Token) => {
    await AsyncStorage.setItem("@token", JSON.stringify(token));
    tokenRef.current = token;
    router.replace("/");
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.setItem("@token", "");
    tokenRef.current = null;
    router.replace("/login");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
        token: tokenRef.current,
        isLoading,
      }}
    >
      {tokenRef.current ? children : null}
    </AuthContext.Provider>
  );
}
