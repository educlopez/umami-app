import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "heroui-native";
import { useWebsites } from "@/src/hooks/useWebsites";
import { useAllLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { LiveIndicator } from "@/src/components/Live/LiveIndicator";
import { Favicon } from "@/src/components/ui/Favicon";
import { PrivateValue } from "@/src/components/ui/PrivateValue";

export default function LiveScreen() {
  const insets = useSafeAreaInsets();
  const { privacyMode } = usePrivacy();
  const { data: websites, refetch } = useWebsites();
  const websiteIds = websites?.map((w) => w.id) || [];
  const { data: liveData } = useAllLiveVisitors(websiteIds);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const totalOnline = liveData?.reduce((sum, site) => sum + site.visitors, 0) || 0;

  const getWebsite = (id: string) =>
    websites?.find((w) => w.id === id);

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Card className="mb-4">
          <Card.Body>
            <Text className="text-sm text-muted">
              Total Online
            </Text>
            <View className="flex-row items-center mt-1">
              <LiveIndicator visitors={privacyMode ? 0 : totalOnline} masked={privacyMode} />
              <Text className="ml-2 text-lg text-muted">
                visitors
              </Text>
            </View>
          </Card.Body>
        </Card>

        <Text className="text-lg font-semibold mb-3 text-foreground">
          By Website
        </Text>

        {liveData?.map((site) => {
          const website = getWebsite(site.id);
          return (
            <Card key={site.id} className="mb-3">
              <Card.Body>
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center gap-3 flex-1">
                    {website && <Favicon domain={website.domain} size={32} />}
                    {privacyMode ? (
                      <PrivateValue value={website?.name || site.id} size="md" />
                    ) : (
                      <Text className="text-base font-medium text-surface-foreground">
                        {website?.name || site.id}
                      </Text>
                    )}
                  </View>
                  <LiveIndicator visitors={privacyMode ? 0 : site.visitors} masked={privacyMode} />
                </View>
              </Card.Body>
            </Card>
          );
        })}

        <Text className="text-xs text-center mt-4 text-muted">
          Updates every 5 seconds
        </Text>
      </ScrollView>
    </View>
  );
}
