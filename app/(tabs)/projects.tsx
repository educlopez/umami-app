import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SymbolView } from "expo-symbols";
import { Card, Skeleton } from "heroui-native";
import { useWebsites } from "@/src/hooks/useWebsites";
import { ProjectCard } from "@/src/components/Project/ProjectCard";

export default function ProjectsScreen() {
  const insets = useSafeAreaInsets();
  const { data: websites, isLoading, refetch } = useWebsites();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {isLoading ? (
          <View className="gap-3">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
                <Card.Body>
                  <Skeleton className="w-1/2 h-5 rounded" />
                  <Skeleton className="w-[70%] h-3.5 rounded mt-2" />
                  <View className="flex-row gap-4 mt-4">
                    <Skeleton className="w-20 h-8 rounded" />
                    <Skeleton className="w-20 h-8 rounded" />
                  </View>
                </Card.Body>
              </Card>
            ))}
          </View>
        ) : websites?.length === 0 ? (
          <View className="items-center justify-center py-20">
            <SymbolView
              name="globe"
              style={{ width: 48, height: 48, marginBottom: 16 }}
              tintColor="#a1a1aa"
            />
            <Text className="text-lg text-muted">
              No websites found
            </Text>
            <Text className="text-sm mt-1 text-muted">
              Add a site in Umami Cloud first
            </Text>
          </View>
        ) : (
          websites?.map((website) => (
            <ProjectCard key={website.id} website={website} />
          ))
        )}
      </ScrollView>
    </View>
  );
}
