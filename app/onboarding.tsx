import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/src/contexts/AuthContext";
import { useThemeContext } from "@/src/contexts/ThemeContext";

export default function OnboardingScreen() {
  const [token, setToken] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const { isDark } = useThemeContext();

  const handleConnect = async () => {
    if (!token.trim()) {
      Alert.alert("Error", "Please enter your API token");
      return;
    }

    setIsValidating(true);
    const isValid = await login(token.trim());
    setIsValidating(false);

    if (isValid) {
      router.replace("/(tabs)");
    } else {
      Alert.alert(
        "Invalid Token",
        "The API token is invalid. Please check and try again."
      );
    }
  };

  const openUmamiDocs = () => {
    Linking.openURL("https://cloud.umami.is/settings/api-keys");
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDark ? "bg-black" : "bg-white"}`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 justify-center px-6">
          <Text
            className={`text-4xl font-bold text-center ${isDark ? "text-white" : "text-black"}`}
          >
            📊
          </Text>
          <Text
            className={`text-2xl font-bold text-center mt-4 ${isDark ? "text-white" : "text-black"}`}
          >
            Umami Analytics
          </Text>
          <Text
            className={`text-center mt-2 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}
          >
            View your website stats on the go
          </Text>

          <View className="mt-10">
            <Text
              className={`text-lg font-semibold mb-4 ${isDark ? "text-white" : "text-black"}`}
            >
              Connect to Umami Cloud
            </Text>

            <View
              className={`p-4 rounded-lg mb-4 ${isDark ? "bg-zinc-900" : "bg-zinc-100"}`}
            >
              <Text className={`${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                1. Go to{" "}
                <Text className="text-indigo-500" onPress={openUmamiDocs}>
                  cloud.umami.is
                </Text>
              </Text>
              <Text
                className={`mt-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
              >
                2. Settings → API Keys
              </Text>
              <Text
                className={`mt-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
              >
                3. Create new API key
              </Text>
              <Text
                className={`mt-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
              >
                4. Paste it below
              </Text>
            </View>

            <TextInput
              value={token}
              onChangeText={setToken}
              placeholder="Paste your API token..."
              placeholderTextColor={isDark ? "#71717a" : "#a1a1aa"}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              className={`p-4 rounded-lg text-base ${
                isDark
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-black"
              }`}
            />

            <Pressable
              onPress={handleConnect}
              disabled={isValidating}
              className={`mt-4 p-4 rounded-lg items-center ${
                isValidating ? "bg-indigo-400" : "bg-indigo-500"
              }`}
            >
              <Text className="text-white font-semibold text-base">
                {isValidating ? "Connecting..." : "Connect"}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
