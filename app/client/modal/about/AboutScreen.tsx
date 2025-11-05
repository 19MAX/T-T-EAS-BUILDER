import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AboutScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-4 py-6 items-center">
          <Ionicons
            name="briefcase-outline"
            size={56}
            color={isDark ? "#60a5fa" : "#2563eb"}
          />
          <Text className="text-3xl font-bold mt-3">Acerca de</Text>
          <Text className="text-muted-foreground text-base text-center mt-1">
            Conoce más sobre nuestra aplicación y su propósito
          </Text>
        </View>

        {/* Contenido */}
        <View className="mx-4 bg-card border border-border rounded-2xl p-5">
          <Text className="text-base text-muted-foreground leading-6 mb-3">
            Nuestra aplicación fue creada para conectar personas que buscan
            **trabajos ocasionales**, servicios rápidos o colaboraciones puntuales.
          </Text>

          <Text className="text-base text-muted-foreground leading-6 mb-3">
            A través de una interfaz sencilla e intuitiva, puedes encontrar o publicar
            oportunidades laborales, ya sean tareas domésticas, apoyo en eventos,
            entregas, o servicios profesionales.
          </Text>

          <Text className="text-base text-muted-foreground leading-6 mb-3">
            Creemos en el poder de la comunidad y la colaboración. Por eso,
            facilitamos el encuentro entre quienes necesitan ayuda y quienes pueden
            ofrecerla, fomentando el trabajo justo y las oportunidades locales.
          </Text>

          <Text className="text-base text-muted-foreground leading-6">
            Nuestra misión es ofrecer una plataforma **segura, accesible y humana** que
            impulse la economía colaborativa y mejore la vida de las personas.
          </Text>
        </View>

        {/* Footer */}
        <View className="px-4 mt-8 items-center">
          <Text className="text-sm text-muted-foreground">
            © 2025 TuApp - Todos los derechos reservados
          </Text>
          <Text className="text-xs text-muted-foreground mt-1">
            Versión 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
