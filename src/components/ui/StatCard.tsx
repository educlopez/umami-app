import { View, Text } from "react-native";
import { Card, Skeleton } from "heroui-native";
import { SymbolView } from "expo-symbols";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { PrivateValue } from "@/src/components/ui/PrivateValue";

interface StatCardProps {
  label: string;
  value: number | string;
  change?: number;
  format?: (value: number) => string;
}

export function StatCard({
  label,
  value,
  change,
  format,
}: StatCardProps) {
  const { privacyMode } = usePrivacy();

  const displayValue =
    typeof value === "number"
      ? format
        ? format(value)
        : value.toLocaleString()
      : value;

  const showChange = change !== undefined && change !== 0 && !privacyMode;
  const isPositive = change !== undefined && change > 0;

  return (
    <Card className="flex-1 min-w-[45%]">
      <Card.Body>
        <Text className="text-sm text-muted">
          {label}
        </Text>
        <View className="mt-1">
          {privacyMode ? (
            <PrivateValue value={displayValue} size="xl" />
          ) : (
            <Text
              className="text-2xl font-bold text-surface-foreground"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {displayValue}
            </Text>
          )}
        </View>
        {showChange && (
          <View className="flex-row items-center mt-1">
            <SymbolView
              name={isPositive ? "arrow.up" : "arrow.down"}
              style={{ width: 12, height: 12 }}
              tintColor={isPositive ? "#22c55e" : "#ef4444"}
            />
            <Text
              className={`text-xs ml-0.5 ${isPositive ? "text-success" : "text-danger"}`}
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {Math.abs(change)}%
            </Text>
          </View>
        )}
      </Card.Body>
    </Card>
  );
}

export function StatCardSkeleton() {
  return (
    <Card className="flex-1 min-w-[45%]">
      <Card.Body>
        <Skeleton className="w-16 h-3.5 rounded" />
        <Skeleton className="w-20 h-7 rounded mt-2" />
        <Skeleton className="w-12 h-3.5 rounded mt-2" />
      </Card.Body>
    </Card>
  );
}
