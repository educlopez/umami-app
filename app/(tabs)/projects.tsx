import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useWebsites } from "@/src/hooks/useWebsites";
import { ProjectCard } from "@/src/components/Project/ProjectCard";
import { Skeleton } from "@/src/components/ui/Skeleton";

export default function ProjectsScreen() {
  const { isDark } = useThemeContext();
  const { data: websites, isLoading, refetch } = useWebsites();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <SafeAreaView
      edges={["bottom"]}
      className={`flex-1 ${isDark ? "bg-black" : "bg-white"}`}
    >
      <ScrollView
        className="flex-1 px-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {isLoading ? (
          <View className="gap-3">
            {[...Array(3)].map((_, i) => (
              <View
                key={i}
                className={`p-4 rounded-xl ${isDark ? "bg-zinc-900" : "bg-zinc-100"}`}
              >
                <Skeleton width="50%" height={20} />
                <Skeleton width="70%" height={14} className="mt-2" />
                <View className="flex-row gap-4 mt-4">
                  <Skeleton width={80} height={30} />
                  <Skeleton width={80} height={30} />
                </View>
              </View>
            ))}
          </View>
        ) : websites?.length === 0 ? (
          <View className="items-center justify-center py-20">
            <Text className="text-4xl mb-4">🌐</Text>
            <Text
              className={`text-lg ${isDark ? "text-zinc-400" : "text-zinc-600"}`}
            >
              No websites found
            </Text>
            <Text
              className={`text-sm mt-1 ${isDark ? "text-zinc-500" : "text-zinc-500"}`}
            >
              Add a site in Umami Cloud first
            </Text>
          </View>
        ) : (
          websites?.map((website) => (
            <ProjectCard key={website.id} website={website} />
          ))
        )}

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
