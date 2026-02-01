import { View, Text } from "react-native";
import { Card } from "./Card";
import { TrendIndicator } from "./TrendIndicator";
import { useThemeContext } from "@/src/contexts/ThemeContext";

interface StatCardProps {
  label: string;
  value: number | string;
  previousValue?: number;
  format?: (value: number) => string;
}

export function StatCard({
  label,
  value,
  previousValue,
  format,
}: StatCardProps) {
  const { isDark } = useThemeContext();
  const displayValue =
    typeof value === "number"
      ? format
        ? format(value)
        : value.toLocaleString()
      : value;

  return (
    <Card className="flex-1 min-w-[45%]">
      <Text className={`text-sm ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
        {label}
      </Text>
      <Text
        className={`text-2xl font-bold mt-1 ${isDark ? "text-white" : "text-black"}`}
      >
        {displayValue}
      </Text>
      {previousValue !== undefined && typeof value === "number" && (
        <View className="mt-1">
          <TrendIndicator current={value} previous={previousValue} />
        </View>
      )}
    </Card>
  );
}

export function StatCardSkeleton() {
  const { isDark } = useThemeContext();
  return (
    <View className={`flex-1 min-w-[45%] p-4 rounded-xl ${isDark ? "bg-zinc-900" : "bg-zinc-100"}`}>
      <View className={`w-16 h-3.5 rounded ${isDark ? "bg-zinc-800" : "bg-zinc-200"}`} />
      <View className={`w-20 h-7 rounded mt-2 ${isDark ? "bg-zinc-800" : "bg-zinc-200"}`} />
      <View className={`w-12 h-3.5 rounded mt-2 ${isDark ? "bg-zinc-800" : "bg-zinc-200"}`} />
    </View>
  );
}
