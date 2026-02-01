import { View, Text } from "react-native";

interface TrendIndicatorProps {
  current: number;
  previous: number;
  format?: "percent" | "number";
}

export function TrendIndicator({
  current,
  previous,
  format = "percent",
}: TrendIndicatorProps) {
  if (previous === 0) {
    return null;
  }

  const change = ((current - previous) / previous) * 100;
  const isPositive = change >= 0;
  const arrow = isPositive ? "↑" : "↓";
  const colorClass = isPositive ? "text-green-500" : "text-red-500";

  const displayValue =
    format === "percent"
      ? `${Math.abs(change).toFixed(0)}%`
      : Math.abs(current - previous).toLocaleString();

  return (
    <View className="flex-row items-center">
      <Text className={`text-sm font-medium ${colorClass}`}>
        {arrow} {displayValue}
      </Text>
    </View>
  );
}
