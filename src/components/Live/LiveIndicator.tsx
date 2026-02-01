import { View, Text } from "react-native";

interface LiveIndicatorProps {
  visitors: number;
}

export function LiveIndicator({ visitors }: LiveIndicatorProps) {
  const isActive = visitors > 0;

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
