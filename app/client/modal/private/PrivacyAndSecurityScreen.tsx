import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PrivacyAndSecurityScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const sections = [
    {
      icon: "shield-checkmark-outline",
      title: "Protección de tu información",
      description:
        "Tu información personal se almacena de manera segura y nunca se comparte con terceros sin tu consentimiento explícito.",
    },
    {
      icon: "lock-closed-outline",
      title: "Seguridad de la cuenta",
      description:
        "Usamos medidas de autenticación seguras para proteger tu cuenta. Te recomendamos mantener tu contraseña privada y segura.",
    },
    {
      icon: "key-outline",
      title: "Gestión de contraseñas",
      description:
        "Puedes cambiar tu contraseña en cualquier momento desde la configuración de tu perfil para mantener tu cuenta protegida.",
    },
    {
      icon: "notifications-outline",
      title: "Notificaciones seguras",
      description:
        "Solo enviamos notificaciones relacionadas con tu cuenta o actividades importantes. No enviamos mensajes con enlaces sospechosos.",
    },
    {
      icon: "document-text-outline",
      title: "Transparencia y control",
      description:
        "Tienes el control total de tus datos. Puedes solicitar la eliminación o actualización de tu información en cualquier momento.",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-4 py-6">
          <Text className="text-3xl font-bold mb-1">
            Privacidad y Seguridad
          </Text>
          <Text className="text-muted-foreground text-base">
            Conoce cómo protegemos tu información y mantenemos segura tu cuenta.
          </Text>
        </View>

        {/* Secciones */}
        {sections.map((item, index) => (
          <View
            key={index}
            className="mx-4 mb-4 bg-card border border-border rounded-2xl p-4 flex-row gap-4 items-start"
          >
            <View
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{
                backgroundColor: isDark ? "#1f2937" : "#f3f4f6",
              }}
            >
              <Ionicons
                name={item.icon as any}
                size={22}
                color={isDark ? "#60a5fa" : "#2563eb"}
              />
            </View>

            <View className="flex-1">
              <Text className="font-semibold text-lg mb-1">{item.title}</Text>
              <Text className="text-sm text-muted-foreground leading-5">
                {item.description}
              </Text>
            </View>
          </View>
        ))}

        {/* Footer */}
        <View className="px-4 mt-6 items-center">
          <Text className="text-xs text-muted-foreground">
            Última actualización: 05 de noviembre de 2025
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
