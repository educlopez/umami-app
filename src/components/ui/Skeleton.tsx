import { View } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";

interface SkeletonProps {
  width?: number | string;
  height?: number;
  className?: string;
}

export function Skeleton({
  width = "100%",
  height = 20,
  className = "",
}: SkeletonProps) {
  const { isDark } = useThemeContext();

  return (
    <View
      style={{ width: width as any, height }}
      className={`rounded ${isDark ? "bg-zinc-800" : "bg-zinc-200"} ${className}`}
    />
  );
}
