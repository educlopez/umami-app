import { View, Text } from "react-native";
import { Card } from "@/src/components/ui/Card";
import { Metric } from "@/src/types/umami";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { Skeleton } from "@/src/components/ui/Skeleton";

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
  const { isDark } = useThemeContext();

  if (isLoading) {
    return (
      <Card className="mt-4">
        <Text
          className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
        >
          {title}
        </Text>
        {[...Array(5)].map((_, i) => (
          <View key={i} className="flex-row justify-between py-2">
            <Skeleton width="60%" height={16} />
            <Skeleton width={50} height={16} />
          </View>
        ))}
      </Card>
    );
  }

  if (!pages?.length) return null;

  return (
    <Card className="mt-4">
      <Text
        className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
      >
        {title}
      </Text>
      {pages.map((page, index) => (
        <View
          key={index}
          className={`flex-row justify-between py-2 ${
            index < pages.length - 1
              ? isDark
                ? "border-b border-zinc-800"
                : "border-b border-zinc-200"
              : ""
          }`}
        >
          <Text
            className={`flex-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
            numberOfLines={1}
          >
            {page.x}
          </Text>
          <Text
            className={`ml-4 font-medium ${isDark ? "text-white" : "text-black"}`}
          >
            {page.y.toLocaleString()}
          </Text>
        </View>
      ))}
    </Card>
  );
}
