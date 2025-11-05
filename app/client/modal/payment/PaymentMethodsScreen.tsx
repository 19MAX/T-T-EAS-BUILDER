import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PaymentMethodsScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const methods = [
    {
      icon: "card-outline",
      title: "Pago con tarjeta",
      description:
        "Puedes realizar tus pagos de forma segura utilizando tarjetas de crédito o débito. Aceptamos las principales redes como Visa, Mastercard y American Express.",
    },
    {
      icon: "logo-google",
      title: "Google Pay",
      description:
        "También puedes pagar fácilmente con Google Pay, sin necesidad de ingresar los datos de tu tarjeta en cada transacción.",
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
          <Text className="text-3xl font-bold mb-1">Métodos de pago</Text>
          <Text className="text-muted-foreground text-base">
            Descubre las opciones disponibles para realizar tus pagos de manera rápida y segura.
          </Text>
        </View>

        {/* Métodos */}
        {methods.map((item, index) => (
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
