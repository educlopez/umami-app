import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Card } from "heroui-native";
import { Website } from "@/src/types/umami";
import { useStats } from "@/src/hooks/useStats";
import { useLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { Favicon } from "@/src/components/ui/Favicon";
import { PrivateValue } from "@/src/components/ui/PrivateValue";

interface ProjectCardProps {
  website: Website;
}

export function ProjectCard({ website }: ProjectCardProps) {
  const router = useRouter();
  const { privacyMode } = usePrivacy();
  const { data: stats } = useStats(website.id, "today");
  const { data: live } = useLiveVisitors(website.id);

  const visitors = stats?.visitors ?? 0;
  const visitorsChange = stats?.comparison?.visitors ?? 0;
  const pageviews = stats?.pageviews ?? 0;

  return (
    <Pressable onPress={() => router.push(`/project/${website.id}`)}>
      <Card className="mb-3">
        <Card.Body>
          <View className="flex-row justify-between items-start">
            <View className="flex-row items-center flex-1 gap-3">
              <Favicon domain={website.domain} size={40} />
              <View className="flex-1">
                {privacyMode ? (
                  <PrivateValue value={website.name} size="lg" />
                ) : (
                  <Text className="text-lg font-semibold text-surface-foreground">
                    {website.name}
                  </Text>
                )}
                {privacyMode ? (
                  <View className="mt-1">
                    <PrivateValue value={website.domain} size="sm" />
                  </View>
                ) : (
                  <Text className="text-sm text-muted">
                    {website.domain}
                  </Text>
                )}
              </View>
            </View>

            {live && live.visitors > 0 && !privacyMode && (
              <View className="flex-row items-center bg-success-soft px-2 py-1 rounded-full">
                <View className="w-2 h-2 rounded-full bg-success mr-1" />
                <Text className="text-success text-xs font-medium">
                  {live.visitors} online
                </Text>
              </View>
            )}
          </View>

          {stats && (
            <View className="flex-row mt-3 gap-4">
              <View>
                <Text className="text-xs text-muted">
                  Visitors today
                </Text>
                <View className="flex-row items-center gap-2">
                  {privacyMode ? (
                    <PrivateValue value={visitors} size="lg" />
                  ) : (
                    <Text
                      className="text-xl font-bold text-surface-foreground"
                      style={{ fontVariant: ["tabular-nums"] }}
                    >
                      {visitors.toLocaleString()}
                    </Text>
                  )}
                  {visitorsChange !== 0 && !privacyMode && (
                    <View className="flex-row items-center">
                      <SymbolView
                        name={visitorsChange > 0 ? "arrow.up" : "arrow.down"}
                        style={{ width: 12, height: 12 }}
                        tintColor={visitorsChange > 0 ? "#22c55e" : "#ef4444"}
                      />
                      <Text
                        className={`text-xs ml-0.5 ${visitorsChange > 0 ? "text-success" : "text-danger"}`}
                        style={{ fontVariant: ["tabular-nums"] }}
                      >
                        {Math.abs(visitorsChange)}%
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              <View>
                <Text className="text-xs text-muted">
                  Page views
                </Text>
                {privacyMode ? (
                  <PrivateValue value={pageviews} size="lg" />
                ) : (
                  <Text
                    className="text-xl font-bold text-surface-foreground"
                    style={{ fontVariant: ["tabular-nums"] }}
                  >
                    {pageviews.toLocaleString()}
                  </Text>
                )}
              </View>
            </View>
          )}
        </Card.Body>
      </Card>
    </Pressable>
  );
}
