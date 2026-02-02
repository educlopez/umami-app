import { View, Text } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { usePrivacy } from "@/src/contexts/PrivacyContext";

interface PrivateValueProps {
  value: string | number;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "redacted" | "classified" | "lock" | "bars";
}

const sizeConfig = {
  sm: { height: 14, minWidth: 40, borderRadius: 3, fontSize: 12, barCount: 3 },
  md: { height: 20, minWidth: 55, borderRadius: 4, fontSize: 14, barCount: 4 },
  lg: { height: 26, minWidth: 70, borderRadius: 5, fontSize: 18, barCount: 5 },
  xl: { height: 34, minWidth: 90, borderRadius: 6, fontSize: 24, barCount: 6 },
};

export function PrivateValue({ value, size = "md", variant = "redacted" }: PrivateValueProps) {
  const { privacyMode } = usePrivacy();
  const { isDark } = useThemeContext();

  if (!privacyMode) {
    return (
      <Text style={{ fontSize: sizeConfig[size].fontSize }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </Text>
    );
  }

  const config = sizeConfig[size];

  // Classified badge style
  if (variant === "classified") {
    return (
      <View
        style={{
          backgroundColor: "#dc2626",
          paddingHorizontal: 8,
          paddingVertical: 3,
          borderRadius: config.borderRadius,
          alignSelf: "flex-start",
        }}
      >
        <Text
          style={{
            color: "#ffffff",
            fontSize: config.fontSize - 4,
            fontWeight: "800",
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          Private
        </Text>
      </View>
    );
  }

  // Lock icon style
  if (variant === "lock") {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: isDark ? "#27272a" : "#e4e4e7",
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: config.borderRadius,
          alignSelf: "flex-start",
          gap: 6,
        }}
      >
        <Text style={{ fontSize: config.fontSize - 2 }}>🔒</Text>
        <Text
          style={{
            color: isDark ? "#71717a" : "#52525b",
            fontSize: config.fontSize - 2,
            fontWeight: "500",
          }}
        >
          Hidden
        </Text>
      </View>
    );
  }

  // Bars style - animated-looking bars
  if (variant === "bars") {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 2,
          height: config.height,
          alignSelf: "flex-start",
        }}
      >
        {[0.4, 0.7, 1, 0.6, 0.8, 0.5].slice(0, config.barCount).map((scale, i) => (
          <View
            key={i}
            style={{
              width: 4,
              height: config.height * scale,
              backgroundColor: isDark ? "#52525b" : "#a1a1aa",
              borderRadius: 2,
            }}
          />
        ))}
      </View>
    );
  }

  // Default "redacted" style - sleek dark bar with subtle pattern
  return (
    <View
      style={{
        height: config.height,
        minWidth: config.minWidth,
        borderRadius: config.borderRadius,
        backgroundColor: isDark ? "#18181b" : "#27272a",
        overflow: "hidden",
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 8,
      }}
    >
      {/* Diagonal stripes pattern */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          flexDirection: "row",
          opacity: 0.15,
        }}
      >
        {[...Array(12)].map((_, i) => (
          <View
            key={i}
            style={{
              width: 2,
              height: "200%",
              backgroundColor: isDark ? "#ffffff" : "#ffffff",
              marginLeft: 6,
              transform: [{ rotate: "45deg" }, { translateY: -10 }],
            }}
          />
        ))}
      </View>
      {/* Small squares pattern */}
      <View style={{ flexDirection: "row", gap: 4 }}>
        {[...Array(3)].map((_, i) => (
          <View
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: 1,
              backgroundColor: isDark ? "#3f3f46" : "#52525b",
            }}
          />
        ))}
      </View>
    </View>
  );
}

// For wrapping text that needs to be inline with other content
export function PrivateText({
  children,
  size = "md",
}: {
  children: string | number;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const { privacyMode } = usePrivacy();
  const { isDark } = useThemeContext();

  const config = sizeConfig[size];

  if (!privacyMode) {
    return (
      <Text style={{ fontSize: config.fontSize }}>
        {typeof children === "number" ? children.toLocaleString() : children}
      </Text>
    );
  }

  return (
    <View
      style={{
        height: config.height * 0.9,
        minWidth: config.minWidth * 0.8,
        borderRadius: config.borderRadius,
        backgroundColor: isDark ? "#27272a" : "#3f3f46",
        alignSelf: "center",
      }}
    />
  );
}
