import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Card } from "@/src/components/ui/Card";
import { Website } from "@/src/types/umami";
import { useStats } from "@/src/hooks/useStats";
import { useLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { TrendIndicator } from "@/src/components/ui/TrendIndicator";

interface ProjectCardProps {
  website: Website;
}

export function ProjectCard({ website }: ProjectCardProps) {
  const router = useRouter();
  const { isDark } = useThemeContext();
  const { data: stats } = useStats(website.id, "today");
  const { data: live } = useLiveVisitors(website.id);

  const visitors = stats?.visitors?.value ?? 0;
  const visitorsPrev = stats?.visitors?.prev ?? 0;
  const pageviews = stats?.pageviews?.value ?? 0;

  return (
    <Pressable onPress={() => router.push(`/project/${website.id}`)}>
      <Card className="mb-3">
        <View className="flex-row justify-between items-start">
          <View className="flex-1">
            <Text
              className={`text-lg font-semibold ${isDark ? "text-white" : "text-black"}`}
            >
              {website.name}
            </Text>
            <Text
              className={`text-sm ${isDark ? "text-zinc-500" : "text-zinc-500"}`}
            >
              {website.domain}
            </Text>
          </View>

          {live && live.visitors > 0 && (
            <View className="flex-row items-center bg-green-500/20 px-2 py-1 rounded-full">
              <View className="w-2 h-2 rounded-full bg-green-500 mr-1" />
              <Text className="text-green-500 text-xs font-medium">
                {live.visitors} online
              </Text>
            </View>
          )}
        </View>

        {stats && (
          <View className="flex-row mt-3 gap-4">
            <View>
              <Text
                className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-500"}`}
              >
                Visitors today
              </Text>
              <View className="flex-row items-center gap-2">
                <Text
                  className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}
                >
                  {visitors.toLocaleString()}
                </Text>
                {visitorsPrev > 0 && (
                  <TrendIndicator
                    current={visitors}
                    previous={visitorsPrev}
                  />
                )}
              </View>
            </View>

            <View>
              <Text
                className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-500"}`}
              >
                Page views
              </Text>
              <Text
                className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}
              >
                {pageviews.toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      </Card>
    </Pressable>
  );
}
