import { View, Text, Pressable } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { ThemeMode } from "@/src/lib/storage";

const options: { value: ThemeMode; label: string; icon: string }[] = [
  { value: "light", label: "Light", icon: "☀️" },
  { value: "dark", label: "Dark", icon: "🌙" },
  { value: "system", label: "System", icon: "⚙️" },
];

export function ThemeToggle() {
  const { themeMode, setTheme, isDark } = useThemeContext();

  return (
    <View className="flex-row gap-2">
      {options.map((option) => {
        const isSelected = themeMode === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => setTheme(option.value)}
            className={`flex-1 items-center py-3 rounded-lg ${
              isSelected
                ? "bg-indigo-500"
                : isDark
                  ? "bg-zinc-800"
                  : "bg-zinc-200"
            }`}
          >
            <Text className="text-lg">{option.icon}</Text>
            <Text
              className={`text-xs mt-1 ${
                isSelected
                  ? "text-white"
                  : isDark
                    ? "text-zinc-400"
                    : "text-zinc-600"
              }`}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
