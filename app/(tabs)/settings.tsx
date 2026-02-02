import { View, Text, Alert, ScrollView, Switch } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card, Button, Divider } from "heroui-native";
import { useAuth } from "@/src/contexts/AuthContext";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { ThemeToggle } from "@/src/components/ui/ThemeToggle";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();
  const { privacyMode, setPrivacyMode } = usePrivacy();

  const handleLogout = () => {
    Alert.alert(
      "Remove API Token",
      "Are you sure you want to remove your API token? You'll need to enter it again to use the app.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: logout,
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 100 }}
      >
        {/* Appearance Section */}
        <Text className="text-sm font-medium text-muted mb-2 uppercase tracking-wide">
          Appearance
        </Text>
        <Card className="mb-6">
          <Card.Body>
            <ThemeToggle />
          </Card.Body>
        </Card>

        {/* Privacy Section */}
        <Text className="text-sm font-medium text-muted mb-2 uppercase tracking-wide">
          Privacy
        </Text>
        <Card className="mb-6">
          <Card.Body>
            <View className="flex-row justify-between items-center">
              <View className="flex-1 mr-4">
                <Text className="font-medium text-surface-foreground">
                  Hide Data
                </Text>
                <Text className="text-sm text-muted">
                  Mask all analytics data for screen recording
                </Text>
              </View>
              <Switch
                value={privacyMode}
                onValueChange={setPrivacyMode}
              />
            </View>
          </Card.Body>
        </Card>

        {/* Account Section */}
        <Text className="text-sm font-medium text-muted mb-2 uppercase tracking-wide">
          Account
        </Text>
        <Card className="mb-6">
          <Card.Body>
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="font-medium text-surface-foreground">
                  API Token
                </Text>
                <Text className="text-sm text-muted">
                  Connected to Umami Cloud
                </Text>
              </View>
              <View className="w-2 h-2 rounded-full bg-success" />
            </View>

            <Divider className="my-4" />

            <Button variant="danger" onPress={handleLogout}>
              <Button.Label>Remove Token</Button.Label>
            </Button>
          </Card.Body>
        </Card>

        {/* About Section */}
        <Text className="text-sm font-medium text-muted mb-2 uppercase tracking-wide">
          About
        </Text>
        <Card>
          <Card.Body>
            <View className="flex-row justify-between items-center">
              <Text className="text-surface-foreground">Version</Text>
              <Text className="text-muted">1.0.0</Text>
            </View>

            <Divider className="my-3" />

            <View className="flex-row justify-between items-center">
              <Text className="text-surface-foreground">Umami Analytics</Text>
              <Text className="text-muted">Cloud API</Text>
            </View>
          </Card.Body>
        </Card>
      </ScrollView>
    </View>
  );
}
