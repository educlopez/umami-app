import { View, Text } from "react-native";
import { Card, Skeleton } from "heroui-native";
import { Metric } from "@/src/types/umami";

interface TopPagesProps {
  pages: Metric[] | undefined;
  isLoading: boolean;
  title?: string;
}

export function TopPages({
  pages,
  isLoading,
  title = "Top Pages",
}: TopPagesProps) {
  if (isLoading) {
    return (
      <Card className="mt-4">
        <Card.Body>
          <Text className="text-lg font-semibold mb-3 text-surface-foreground">
            {title}
          </Text>
          {[...Array(5)].map((_, i) => (
            <View key={i} className="flex-row justify-between py-2">
              <Skeleton className="w-[60%] h-4 rounded" />
              <Skeleton className="w-12 h-4 rounded" />
            </View>
          ))}
        </Card.Body>
      </Card>
    );
  }

  if (!pages?.length) return null;

  return (
    <Card className="mt-4">
      <Card.Body>
        <Text className="text-lg font-semibold mb-3 text-surface-foreground">
          {title}
        </Text>
        {pages.map((page, index) => (
          <View
            key={index}
            className={`flex-row justify-between py-2 ${
              index < pages.length - 1 ? "border-b border-divider" : ""
            }`}
          >
            <Text className="flex-1 text-muted" numberOfLines={1}>
              {page.x}
            </Text>
            <Text
              className="ml-4 font-medium text-surface-foreground"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {page.y.toLocaleString()}
            </Text>
          </View>
        ))}
      </Card.Body>
    </Card>
  );
}
