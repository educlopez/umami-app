import { useState } from "react";
import { View, Image } from "react-native";
import { SymbolView } from "expo-symbols";
import { useThemeContext } from "@/src/contexts/ThemeContext";

interface FaviconProps {
  domain: string;
  size?: number;
}

export function Favicon({ domain, size = 32 }: FaviconProps) {
  const [hasError, setHasError] = useState(false);
  const { isDark } = useThemeContext();

  // Clean domain (remove protocol if present)
  const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

  // Use DuckDuckGo's favicon service (same as Umami web version)
  const faviconUrl = `https://icons.duckduckgo.com/ip3/${cleanDomain}.ico`;

  if (hasError) {
    return (
      <View
        className="items-center justify-center rounded-lg bg-muted/20"
        style={{ width: size, height: size }}
      >
        <SymbolView
          name="globe"
          style={{ width: size * 0.6, height: size * 0.6 }}
          tintColor={isDark ? "#71717a" : "#a1a1aa"}
        />
      </View>
    );
  }

  // Neutral background that provides contrast for both white and dark favicons
  const containerBg = isDark ? "#27272a" : "#f4f4f5";

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.25,
        backgroundColor: containerBg,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Image
        source={{ uri: faviconUrl }}
        style={{
          width: size * 0.7,
          height: size * 0.7,
        }}
        resizeMode="contain"
        onError={() => setHasError(true)}
      />
    </View>
  );
}
