import { View, Text, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useAuth } from "@/src/contexts/AuthContext";
import { Card } from "@/src/components/ui/Card";
import { ThemeToggle } from "@/src/components/ui/ThemeToggle";

export default function SettingsScreen() {
  const { isDark } = useThemeContext();
  const { logout } = useAuth();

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
    <SafeAreaView
      edges={["bottom"]}
      className={`flex-1 ${isDark ? "bg-black" : "bg-white"}`}
    >
      <View className="flex-1 px-4">
        <Text
          className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
        >
          Appearance
        </Text>
        <Card className="mb-6">
          <ThemeToggle />
        </Card>

        <Text
          className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
        >
          Account
        </Text>
        <Card className="mb-6">
          <View className="flex-row justify-between items-center">
            <View>
              <Text
                className={`font-medium ${isDark ? "text-white" : "text-black"}`}
              >
                API Token
              </Text>
              <Text
                className={`text-sm ${isDark ? "text-zinc-500" : "text-zinc-500"}`}
              >
                ••••••••••••
              </Text>
            </View>
          </View>

          <Pressable
            onPress={handleLogout}
            className="mt-4 p-3 rounded-lg bg-red-500/10"
          >
            <Text className="text-red-500 text-center font-medium">
              Remove Token
            </Text>
          </Pressable>
        </Card>

        <Text
          className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
        >
          About
        </Text>
        <Card>
          <View className="flex-row justify-between">
            <Text className={`${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
              Version
            </Text>
            <Text className={`${isDark ? "text-white" : "text-black"}`}>
              1.0.0
            </Text>
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
}
