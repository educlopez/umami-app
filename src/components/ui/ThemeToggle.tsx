import { useState, useEffect } from "react";
import { Tabs } from "heroui-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { ThemeMode } from "@/src/lib/storage";

const options: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export function ThemeToggle() {
  const { themeMode, setTheme } = useThemeContext();
  const [value, setValue] = useState<string>(themeMode);

  useEffect(() => {
    setValue(themeMode);
  }, [themeMode]);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    setTheme(newValue as ThemeMode);
  };

  return (
    <Tabs value={value} onValueChange={handleChange} variant="pill">
      <Tabs.List className="w-full">
        <Tabs.Indicator />
        {options.map((option) => (
          <Tabs.Trigger key={option.value} value={option.value} className="flex-1">
            <Tabs.Label>{option.label}</Tabs.Label>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs>
  );
}
