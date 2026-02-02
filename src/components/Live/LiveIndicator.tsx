import { View, Text } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";

interface LiveIndicatorProps {
  visitors: number;
  masked?: boolean;
}

export function LiveIndicator({ visitors, masked }: LiveIndicatorProps) {
  const { isDark } = useThemeContext();
  const isActive = visitors > 0 && !masked;

  if (masked) {
    return (
      <View className="flex-row items-center">
        <View className="w-3 h-3 rounded-full mr-2 bg-zinc-500" />
        <View
          style={{
            width: 36,
            height: 28,
            borderRadius: 6,
            backgroundColor: isDark ? "#27272a" : "#e4e4e7",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 14, color: isDark ? "#52525b" : "#a1a1aa" }}>
            🔒
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-row items-center">
      <View
        className={`w-3 h-3 rounded-full mr-2 ${isActive ? "bg-green-500" : "bg-zinc-500"}`}
      />
      <Text
        className={`text-2xl font-bold ${isActive ? "text-green-500" : "text-zinc-500"}`}
      >
        {visitors}
      </Text>
    </View>
  );
}
