import { useState, useCallback } from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { Card, Skeleton } from "heroui-native";
import Svg, {
  Path,
  Line,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
  Circle,
  Rect,
} from "react-native-svg";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { PrivateValue } from "@/src/components/ui/PrivateValue";
import { PageviewsResponse, DateRange } from "@/src/types/umami";

interface PageviewsChartProps {
  data: PageviewsResponse | undefined;
  isLoading: boolean;
  dateRange: DateRange;
}

interface TooltipData {
  x: number;
  y: number;
  value: number;
  label: string;
  index: number;
}

export function PageviewsChart({ data, isLoading, dateRange }: PageviewsChartProps) {
  const { isDark } = useThemeContext();
  const { privacyMode } = usePrivacy();
  const { width } = useWindowDimensions();
  const [activePoint, setActivePoint] = useState<TooltipData | null>(null);
  const tooltipOpacity = useSharedValue(0);

  const chartHeight = 200;
  const chartWidth = width - 64;
  const padding = { top: 20, right: 15, bottom: 35, left: 40 };
  const lineColor = "#3b82f6"; // Blue like Vercel

  // Calculate all derived values (safe even with empty data)
  const chartData = data?.sessions?.map((session, index) => ({
    label: formatLabel(data.pageviews[index]?.x ?? "", dateRange),
    fullLabel: formatFullLabel(data.pageviews[index]?.x ?? "", dateRange),
    value: session.y,
  })) ?? [];

  const totalVisitors = data?.sessions?.reduce((sum, d) => sum + d.y, 0) ?? 0;
  const maxValue = Math.max(...chartData.map(d => d.value), 1);
  const yMax = Math.ceil(maxValue * 1.1) || 1;

  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const points = chartData.map((item, index) => {
    const x = padding.left + (index / (chartData.length - 1 || 1)) * innerWidth;
    const y = padding.top + innerHeight - (item.value / yMax) * innerHeight;
    return { x, y, value: item.value, label: item.fullLabel };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1]?.x ?? padding.left} ${padding.top + innerHeight} L ${padding.left} ${padding.top + innerHeight} Z`
    : "";

  const gridLineColor = isDark ? "#27272a" : "#e5e7eb";
  const textColor = isDark ? "#6b7280" : "#9ca3af";
  const yTicks = 5;
  const yTickValues = Array.from({ length: yTicks }, (_, i) => Math.round((yMax / (yTicks - 1)) * i));

  // All hooks must be called before any early returns
  const showTooltip = useCallback((point: TooltipData | null) => {
    setActivePoint(point);
  }, []);

  const hideTooltip = useCallback(() => {
    setActivePoint(null);
  }, []);

  const findClosestPoint = useCallback((touchX: number): TooltipData | null => {
    if (points.length === 0) return null;

    let closestIndex = 0;
    let closestDistance = Math.abs(touchX - points[0].x);

    for (let i = 1; i < points.length; i++) {
      const distance = Math.abs(touchX - points[i].x);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    }

    const point = points[closestIndex];
    return {
      x: point.x,
      y: point.y,
      value: point.value,
      label: point.label,
      index: closestIndex,
    };
  }, [points]);

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .onStart((e) => {
      const point = findClosestPoint(e.x);
      if (point) {
        tooltipOpacity.value = withTiming(1, { duration: 100 });
        showTooltip(point);
      }
    })
    .onUpdate((e) => {
      const point = findClosestPoint(e.x);
      if (point) {
        showTooltip(point);
      }
    })
    .onEnd(() => {
      tooltipOpacity.value = withTiming(0, { duration: 200 });
      hideTooltip();
    });

  const tapGesture = Gesture.Tap()
    .runOnJS(true)
    .onStart((e) => {
      const point = findClosestPoint(e.x);
      if (point) {
        tooltipOpacity.value = withTiming(1, { duration: 100 });
        showTooltip(point);
        setTimeout(() => {
          tooltipOpacity.value = withTiming(0, { duration: 200 });
          hideTooltip();
        }, 2000);
      }
    });

  const composedGesture = Gesture.Race(panGesture, tapGesture);

  const tooltipAnimatedStyle = useAnimatedStyle(() => ({
    opacity: tooltipOpacity.value,
  }));

  // Early returns after all hooks
  if (isLoading) {
    return <PageviewsChartSkeleton />;
  }

  if (!data || data.pageviews.length === 0) {
    return (
      <Card className="mb-4">
        <Card.Body>
          <Text className="text-center text-muted py-8">
            No data for this period
          </Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="mb-4">
      <Card.Body>
        {/* Header */}
        <View className="flex-row items-center mb-3">
          <View className="flex-row items-center">
            <View
              className="w-2 h-2 rounded-full mr-2"
              style={{ backgroundColor: lineColor }}
            />
            <Text className="text-sm font-medium text-surface-foreground">
              Visitors
            </Text>
            {privacyMode ? (
              <View className="ml-2">
                <PrivateValue value={totalVisitors} size="sm" variant="lock" />
              </View>
            ) : (
              <Text className="text-sm text-muted ml-2">
                {totalVisitors.toLocaleString()} total
              </Text>
            )}
          </View>
        </View>

        {/* Chart with gesture handler */}
        <GestureDetector gesture={composedGesture}>
          <View style={{ position: "relative" }}>
            <Svg width={chartWidth} height={chartHeight}>
              <Defs>
                <LinearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor={lineColor} stopOpacity={isDark ? 0.4 : 0.2} />
                  <Stop offset="100%" stopColor={lineColor} stopOpacity={0} />
                </LinearGradient>
              </Defs>

              {/* Horizontal grid lines */}
              {yTickValues.map((value, i) => {
                const y = padding.top + innerHeight - (value / yMax) * innerHeight;
                return (
                  <Line
                    key={`grid-${i}`}
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke={gridLineColor}
                    strokeWidth={1}
                  />
                );
              })}

              {/* Y-axis labels */}
              {yTickValues.map((value, i) => {
                const y = padding.top + innerHeight - (value / yMax) * innerHeight;
                return privacyMode ? (
                  <Rect
                    key={`y-label-${i}`}
                    x={padding.left - 28}
                    y={y - 6}
                    width={20}
                    height={12}
                    rx={3}
                    fill={isDark ? "#27272a" : "#e4e4e7"}
                  />
                ) : (
                  <SvgText
                    key={`y-label-${i}`}
                    x={padding.left - 8}
                    y={y + 4}
                    fontSize={11}
                    fill={textColor}
                    textAnchor="end"
                  >
                    {formatYValue(value)}
                  </SvgText>
                );
              })}

              {/* Area fill */}
              {points.length > 1 && (
                <Path d={areaPath} fill="url(#areaGradient)" />
              )}

              {/* Line */}
              {points.length > 1 && (
                <Path
                  d={linePath}
                  stroke={lineColor}
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Data points (only show if few data points or active) */}
              {points.map((point, index) => {
                const isActive = activePoint?.index === index;
                const showNormal = points.length <= 10;
                if (!isActive && !showNormal) return null;

                return (
                  <Circle
                    key={index}
                    cx={point.x}
                    cy={point.y}
                    r={isActive ? 5 : 3}
                    fill={isDark ? "#0a0a0a" : "#ffffff"}
                    stroke={lineColor}
                    strokeWidth={2}
                  />
                );
              })}

              {/* Vertical indicator line */}
              {activePoint && (
                <Line
                  x1={activePoint.x}
                  y1={padding.top}
                  x2={activePoint.x}
                  y2={padding.top + innerHeight}
                  stroke={isDark ? "#ffffff" : "#374151"}
                  strokeWidth={1}
                  strokeDasharray="4,4"
                />
              )}

              {/* X-axis labels */}
              {chartData.map((item, index) => {
                const showEvery = chartData.length > 12 ? Math.ceil(chartData.length / 6) :
                                  chartData.length > 7 ? 2 : 1;
                if (index % showEvery !== 0 && index !== chartData.length - 1) return null;

                const x = padding.left + (index / (chartData.length - 1 || 1)) * innerWidth;
                return (
                  <SvgText
                    key={`label-${index}`}
                    x={x}
                    y={chartHeight - 10}
                    fontSize={11}
                    fill={textColor}
                    textAnchor="middle"
                  >
                    {item.label}
                  </SvgText>
                );
              })}
            </Svg>

            {/* Tooltip */}
            {activePoint && (
              <Animated.View
                style={[
                  {
                    position: "absolute",
                    top: Math.max(padding.top, activePoint.y - 60),
                    left: Math.min(
                      Math.max(10, activePoint.x - 60),
                      chartWidth - 130
                    ),
                    backgroundColor: isDark ? "#18181b" : "#ffffff",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 4,
                    elevation: 4,
                    borderWidth: 1,
                    borderColor: isDark ? "#27272a" : "#e5e7eb",
                  },
                  tooltipAnimatedStyle,
                ]}
              >
                <View className="flex-row items-center mb-1">
                  <View
                    className="w-2 h-2 rounded-full mr-2"
                    style={{ backgroundColor: lineColor }}
                  />
                  {privacyMode ? (
                    <View className="flex-row items-center gap-2">
                      <Text
                        className="font-semibold"
                        style={{ color: isDark ? "#ffffff" : "#111827" }}
                      >
                        Visitors
                      </Text>
                      <PrivateValue value={activePoint.value} size="sm" />
                    </View>
                  ) : (
                    <Text
                      className="font-semibold"
                      style={{ color: isDark ? "#ffffff" : "#111827" }}
                    >
                      Visitors {activePoint.value.toLocaleString()}
                    </Text>
                  )}
                </View>
                <Text
                  className="text-xs"
                  style={{ color: isDark ? "#9ca3af" : "#6b7280" }}
                >
                  {activePoint.label}
                </Text>
              </Animated.View>
            )}
          </View>
        </GestureDetector>
      </Card.Body>
    </Card>
  );
}

function formatYValue(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
}

function formatLabel(dateString: string, dateRange: DateRange): string {
  if (!dateString) return "";
  const date = new Date(dateString);

  switch (dateRange) {
    case "today":
    case "24h":
      return date.toLocaleTimeString([], { hour: "numeric", hour12: true });
    case "thisWeek":
    case "7d":
      return date.toLocaleDateString([], { weekday: "short" });
    case "thisMonth":
    case "30d":
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    case "90d":
    case "6months":
    case "thisYear":
      return date.toLocaleDateString([], { month: "short" });
    default:
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
  }
}

function formatFullLabel(dateString: string, dateRange: DateRange): string {
  if (!dateString) return "";
  const date = new Date(dateString);

  switch (dateRange) {
    case "today":
    case "24h":
      return date.toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    default:
      return date.toLocaleDateString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
  }
}

export function PageviewsChartSkeleton() {
  return (
    <Card className="mb-4">
      <Card.Body>
        <View className="flex-row justify-center gap-6 mb-4">
          <Skeleton className="w-24 h-4 rounded" />
          <Skeleton className="w-24 h-4 rounded" />
        </View>
        <Skeleton className="w-full h-48 rounded" />
      </Card.Body>
    </Card>
  );
}
