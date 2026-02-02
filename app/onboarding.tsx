import { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Card, TextField, Button, Spinner } from "heroui-native";
import { useAuth } from "@/src/contexts/AuthContext";

export default function OnboardingScreen() {
  const [token, setToken] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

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
    <View className="flex-1 bg-background">
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View className="flex-1 justify-center px-6">
            <View className="items-center">
              <SymbolView
                name="chart.bar.fill"
                style={{ width: 48, height: 48 }}
                tintColor="#6366f1"
              />
            </View>
            <Text className="text-2xl font-bold text-center mt-4 text-foreground">
              Umami Analytics
            </Text>
            <Text className="text-center mt-2 text-muted">
              View your website stats on the go
            </Text>

            <View className="mt-10">
              <Text className="text-lg font-semibold mb-4 text-foreground">
                Connect to Umami Cloud
              </Text>

              <Card className="mb-4">
                <Card.Body>
                  <Text className="text-surface-foreground">
                    1. Go to{" "}
                    <Text className="text-link" onPress={openUmamiDocs}>
                      cloud.umami.is
                    </Text>
                  </Text>
                  <Text className="mt-1 text-surface-foreground">
                    2. Settings → API Keys
                  </Text>
                  <Text className="mt-1 text-surface-foreground">
                    3. Create new API key
                  </Text>
                  <Text className="mt-1 text-surface-foreground">
                    4. Paste it below
                  </Text>
                </Card.Body>
              </Card>

              <TextField>
                <TextField.Label>API Token</TextField.Label>
                <TextField.Input
                  value={token}
                  onChangeText={setToken}
                  placeholder="Paste your API token..."
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </TextField>

              <Button
                variant="primary"
                onPress={handleConnect}
                isDisabled={isValidating}
                className="mt-4"
              >
                {isValidating ? (
                  <>
                    <Spinner size="sm" color="#ffffff" />
                    <Button.Label>Connecting...</Button.Label>
                  </>
                ) : (
                  <Button.Label>Connect</Button.Label>
                )}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
