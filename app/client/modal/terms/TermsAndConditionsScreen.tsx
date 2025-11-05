import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TermsAndConditionsScreen() {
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
        <View className="px-4 py-6">
          <Text className="text-3xl font-bold mb-1">
            Términos y condiciones
          </Text>
          <Text className="text-muted-foreground text-base">
            Por favor, revisa detenidamente nuestros términos antes de usar la aplicación.
          </Text>
        </View>

        {/* Contenido */}
        <View className="mx-4 bg-card border border-border rounded-2xl p-4">
          <Text className="text-base leading-6 text-muted-foreground mb-4">
            Esta aplicación ha sido desarrollada para conectar personas que buscan
            oportunidades laborales ocasionales o servicios específicos. Al usar la
            plataforma, aceptas comportarte de manera responsable y cumplir con las normas
            de convivencia y uso seguro.
          </Text>

          <Text className="text-base leading-6 text-muted-foreground mb-4">
            La información que compartes es utilizada únicamente para fines de conexión y
            comunicación dentro de la plataforma. No compartimos tus datos personales con
            terceros sin tu consentimiento.
          </Text>

          <Text className="text-base leading-6 text-muted-foreground mb-4">
            Cualquier uso indebido, fraude o comportamiento inapropiado puede resultar en
            la suspensión o eliminación de la cuenta del usuario.
          </Text>

          <View className="flex-row items-center mt-4">
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color={isDark ? "#22c55e" : "#16a34a"}
              style={{ marginRight: 6 }}
            />
            <Text className="text-sm text-muted-foreground">
              Al continuar, confirmas que aceptas estos términos.
            </Text>
          </View>
        </View>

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
