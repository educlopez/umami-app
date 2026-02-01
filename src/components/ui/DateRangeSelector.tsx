import { View, Text, Pressable, ScrollView } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { DateRange } from "@/src/types/umami";

interface DateRangeSelectorProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const options: { value: DateRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
  { value: "thisMonth", label: "This Month" },
];

export function DateRangeSelector({ value, onChange }: DateRangeSelectorProps) {
  const { isDark } = useThemeContext();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mb-4"
    >
      <View className="flex-row gap-2 px-1">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              className={`px-4 py-2 rounded-full ${
                isSelected
                  ? "bg-indigo-500"
                  : isDark
                    ? "bg-zinc-800"
                    : "bg-zinc-200"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  isSelected
                    ? "text-white"
                    : isDark
                      ? "text-zinc-300"
                      : "text-zinc-700"
                }`}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
