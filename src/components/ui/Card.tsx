import { View } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  const { isDark } = useThemeContext();

  return (
    <View
      className={`rounded-xl p-4 ${isDark ? "bg-zinc-900" : "bg-zinc-100"} ${className}`}
    >
      {children}
    </View>
  );
}
