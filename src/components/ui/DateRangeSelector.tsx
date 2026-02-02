import { Tabs } from "heroui-native";
import { DateRange } from "@/src/types/umami";

interface DateRangeSelectorProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const options: { value: DateRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "24h", label: "24h" },
  { value: "thisWeek", label: "Week" },
  { value: "7d", label: "7D" },
  { value: "thisMonth", label: "Month" },
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
  { value: "thisYear", label: "Year" },
  { value: "6months", label: "6M" },
];

export function DateRangeSelector({ value, onChange }: DateRangeSelectorProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(v) => onChange(v as DateRange)}
      variant="pill"
      className="mb-4"
    >
      <Tabs.List>
        <Tabs.ScrollView scrollAlign="center">
          <Tabs.Indicator />
          {options.map((option) => (
            <Tabs.Trigger key={option.value} value={option.value}>
              <Tabs.Label>{option.label}</Tabs.Label>
            </Tabs.Trigger>
          ))}
        </Tabs.ScrollView>
      </Tabs.List>
    </Tabs>
  );
}
