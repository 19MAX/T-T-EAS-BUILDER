import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { Notificacion, useNotifications } from "@/hooks/example/notificatons/useNotification";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotificationsScreen() {
  const { colorScheme } = useColorScheme();
  const {
    notificaciones,
    unreadCount,
    loading,
    error,
    isMarkingAsRead,
    markAsRead,
    refetch,
  } = useNotifications();

  const [refreshing, setRefreshing] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // 👇 Cargar notificaciones automáticamente al entrar a la pantalla
  useEffect(() => {
    refetch();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  const handleNotificationPress = async (notificacion: Notificacion) => {
    if (expandedId === notificacion.id) {
      setExpandedId(null);
    } else {
      setExpandedId(notificacion.id || null);

      if (!notificacion.leida && notificacion.id) {
        await markAsRead(notificacion.id);
      }
    }
  };

  const getNotificationIcon = (tipo?: string) => {
    switch (tipo) {
      case "credito":
        return { name: "diamond" as const, color: "#10b981" };
      case "oferta":
        return { name: "pricetag" as const, color: "#3b82f6" };
      case "servicio":
        return { name: "briefcase" as const, color: "#8b5cf6" };
      case "sistema":
        return { name: "information-circle" as const, color: "#6b7280" };
      default:
        return { name: "notifications" as const, color: "#f59e0b" };
    }
  };

  const formatRelativeTime = (dateString?: string) => {
    if (!dateString) return "";

    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

      if (diffInSeconds < 60) return "Ahora";
      if (diffInSeconds < 3600) return `Hace ${Math.floor(diffInSeconds / 60)}m`;
      if (diffInSeconds < 86400) return `Hace ${Math.floor(diffInSeconds / 3600)}h`;
      if (diffInSeconds < 604800) return `Hace ${Math.floor(diffInSeconds / 86400)}d`;

      const formatter = new Intl.DateTimeFormat("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      return formatter.format(date); // Ejemplo: "05 nov 2025"
    } catch {
      return "";
    }
  };

  // 🧩 Skeleton individual de notificación
  const NotificationSkeleton = () => (
    <View className="px-4 mb-3">
      <View className="bg-card border border-border rounded-xl p-4">
        <View className="flex-row items-start gap-3">
          <Skeleton className="w-10 h-10 rounded-full" />
          <View className="flex-1 gap-2">
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-3 w-full rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </View>
        </View>
      </View>
    </View>
  );

  // 🔹 Render de cada notificación
  const renderNotification = ({ item }: { item: Notificacion }) => {
    const icon = getNotificationIcon(item.tipo);
    const isExpanded = expandedId === item.id;
    const isUnread = !item.leida;

    return (
      <TouchableOpacity
        onPress={() => handleNotificationPress(item)}
        className="px-4 mb-3"
        activeOpacity={0.7}
      >
        <View
          className={`rounded-xl p-4 ${
            isUnread
              ? "bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800"
              : "bg-card border border-border"
          }`}
        >
          <View className="flex-row items-start gap-3">
            {/* Icono */}
            <View
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ backgroundColor: `${icon.color}20` }}
            >
              <Ionicons name={icon.name} size={20} color={icon.color} />
            </View>

            {/* Contenido */}
            <View className="flex-1">
              <View className="flex-row items-start justify-between mb-1">
                <Text
                  className={`flex-1 font-semibold ${
                    isUnread ? "text-foreground" : "text-muted-foreground"
                  }`}
                  numberOfLines={isExpanded ? undefined : 1}
                >
                  {item.titulo}
                </Text>
                {isUnread && (
                  <View className="w-2 h-2 bg-blue-500 rounded-full ml-2 mt-1" />
                )}
              </View>

              <Text
                className="text-sm text-muted-foreground mb-2"
                numberOfLines={isExpanded ? undefined : 2}
              >
                {item.mensaje}
              </Text>

              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-muted-foreground">
                  {formatRelativeTime(item.fechaCreacion)}
                </Text>

                {isExpanded && (
                  <Ionicons
                    name="chevron-up"
                    size={16}
                    color={colorScheme === "dark" ? "#9ca3af" : "#6b7280"}
                  />
                )}
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // 🔹 Header
  const ListHeaderComponent = () => (
    <View className="px-4 py-4">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-2xl font-bold">Notificaciones</Text>
        {unreadCount > 0 && (
          <View className="bg-blue-500 px-3 py-1 rounded-full">
            <Text className="text-white text-sm font-semibold">
              {unreadCount}
            </Text>
          </View>
        )}
      </View>
      {unreadCount > 0 && (
        <Text className="text-sm text-muted-foreground">
          Tienes {unreadCount} notificación{unreadCount !== 1 ? "es" : ""} sin leer
        </Text>
      )}
    </View>
  );

  // 🔹 Sin notificaciones
  const ListEmptyComponent = () => (
    <View className="items-center justify-center py-12 px-4">
      <View className="w-20 h-20 bg-muted rounded-full items-center justify-center mb-4">
        <Ionicons
          name="notifications-off-outline"
          size={40}
          color={colorScheme === "dark" ? "#9ca3af" : "#6b7280"}
        />
      </View>
      <Text className="text-xl font-semibold mb-2">No hay notificaciones</Text>
      <Text className="text-muted-foreground text-center">
        Cuando recibas notificaciones, aparecerán aquí
      </Text>
    </View>
  );

  // 🔹 Skeleton general (loading inicial)
  if (loading && !refreshing) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="px-4 py-4">
          <Skeleton className="h-8 w-40 rounded mb-2" />
          <Skeleton className="h-4 w-60 rounded" />
        </View>
        <FlatList
          data={[1, 2, 3, 4, 5]}
          renderItem={() => <NotificationSkeleton />}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={{ paddingBottom: 16 }}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    );
  }

  // 🔹 Error en la carga
  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 items-center justify-center px-4">
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colorScheme === "dark" ? "#ef4444" : "#dc2626"}
          />
          <Text className="text-lg font-semibold mt-4 text-center">{error}</Text>
          <Button onPress={() => refetch()} className="mt-6">
            <Text>Reintentar</Text>
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  // 🔹 Vista principal
  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        data={notificaciones}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id || Math.random().toString()}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colorScheme === "dark" ? "#ffffff" : "#000000"}
          />
        }
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 16,
        }}
        showsVerticalScrollIndicator={false}
      />

      {/* Indicador de proceso (marcando como leída) */}
      {isMarkingAsRead && (
        <View className="absolute bottom-4 left-0 right-0 items-center">
          <View className="bg-card border border-border rounded-full px-4 py-2 flex-row items-center gap-2 shadow-lg">
            <ActivityIndicator size="small" />
            <Text className="text-sm">Marcando como leída...</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
