import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCredits } from "@/hooks/example/useCredits";
import { useAuth } from "@/providers/AuthProvider";
import { useToast } from "@/providers/ToastProvider";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type PaymentMethod = "card" | "google-pay" | null;

export default function PaymentMethodsScreen() {
  const { paqueteId, cantidad, precio } = useLocalSearchParams<{
    paqueteId: string;
    cantidad: string;
    precio: string;
  }>();
  const router = useRouter();
  const toast = useToast();

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(null);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Dentro del componente
  const { user } = useAuth();

  const { buyLoading, buyCredits, resetBuyState } = useCredits(
    () => {
      setProcessing(false);
      setShowSuccessDialog(true);
    },
    (error) => {
      setProcessing(false);
      toast.error(error || "Error al procesar el pago");
      resetBuyState();
    }
  );

  const handlePaymentMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
  };

  const handleContinue = () => {
    if (!selectedMethod) {
      toast.error("Selecciona un método de pago");
      return;
    }

    if (selectedMethod === "card") {
      // Navegar a la pantalla de ingreso de tarjeta
      router.push({
        pathname: "/client/modal/credits/card-payment",
        params: { paqueteId, cantidad, precio },
      });
    } else if (selectedMethod === "google-pay") {
      // Simular pago con Google Pay
      handleGooglePay();
    }
  };

  const handleGooglePay = async () => {
    if (!user?.id) {
      toast.error("Usuario no autenticado");
      return;
    }

    setProcessing(true);

    // Simular el proceso de Google Pay (2 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Procesar la compra con userId
    await buyCredits(paqueteId, user.id);
  };

  const handleCloseSuccessDialog = () => {
    setShowSuccessDialog(false);
    resetBuyState();
    // Volver a la pantalla principal o de créditos
    router.back();
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 py-6 border-b border-border">
          <Text className="text-2xl font-bold mb-2">Método de Pago</Text>
          <View className="flex-row items-center gap-2">
            <Text className="text-muted-foreground">Total a pagar:</Text>
            <Text className="text-xl font-bold text-green-600 dark:text-green-400">
              ${precio}
            </Text>
          </View>
          <Text className="text-sm text-muted-foreground mt-1">
            {cantidad} créditos
          </Text>
        </View>

        {/* Payment Methods */}
        <View className="px-4 py-6">
          <Text className="font-semibold mb-4">
            Selecciona tu método de pago
          </Text>

          {/* Google Pay Option */}
          <TouchableOpacity
            onPress={() => handlePaymentMethodSelect("google-pay")}
            className={`border rounded-xl p-4 mb-3 ${
              selectedMethod === "google-pay"
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : "border-border bg-card"
            }`}
            disabled={processing || buyLoading}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="w-12 h-12 bg-white dark:bg-gray-800 rounded-lg items-center justify-center">
                  <Image
                    source={{
                      uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png",
                    }}
                    style={{ width: 32, height: 32 }}
                    resizeMode="contain"
                  />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold">Google Pay</Text>
                  <Text className="text-sm text-muted-foreground">
                    Pago rápido y seguro
                  </Text>
                </View>
              </View>
              {selectedMethod === "google-pay" && (
                <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              )}
            </View>
          </TouchableOpacity>

          {/* Credit/Debit Card Option */}
          <TouchableOpacity
            onPress={() => handlePaymentMethodSelect("card")}
            className={`border rounded-xl p-4 ${
              selectedMethod === "card"
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : "border-border bg-card"
            }`}
            disabled={processing || buyLoading}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg items-center justify-center">
                  <Ionicons name="card" size={24} color="#3b82f6" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold">
                    Tarjeta de Crédito/Débito
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    Visa, Mastercard, American Express
                  </Text>
                </View>
              </View>
              {selectedMethod === "card" && (
                <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Security Badge */}
        <View className="px-4 py-6">
          <View className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex-row items-start gap-3">
            <Ionicons name="shield-checkmark" size={24} color="#3b82f6" />
            <View className="flex-1">
              <Text className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                Pago 100% Seguro
              </Text>
              <Text className="text-sm text-blue-700 dark:text-blue-200">
                Tus datos están protegidos con encriptación de nivel bancario.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View className="px-4 py-4 border-t border-border bg-background">
        <Button
          onPress={handleContinue}
          disabled={!selectedMethod || processing || buyLoading}
          className="w-full"
        >
          {processing || buyLoading ? (
            <View className="flex-row items-center gap-2">
              <Text className="text-white font-semibold">Procesando...</Text>
            </View>
          ) : (
            <Text className="font-semibold">Continuar</Text>
          )}
        </Button>
      </View>

      {/* Success Dialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <View className="items-center mb-4">
              <View className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full items-center justify-center">
                <Ionicons name="checkmark-circle" size={40} color="#10b981" />
              </View>
            </View>
            <AlertDialogTitle className="text-center">
              ¡Pago Exitoso!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Tu compra de {cantidad} créditos ha sido procesada exitosamente.
              Los créditos ya están disponibles en tu cuenta.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <View className="py-4 items-center">
            <View className="bg-green-50 dark:bg-green-900/20 px-6 py-3 rounded-lg">
              <Text className="text-2xl font-bold text-green-600 dark:text-green-400 text-center">
                +{cantidad}
              </Text>
              <Text className="text-sm text-muted-foreground text-center mt-1">
                Créditos agregados
              </Text>
            </View>
          </View>

          <AlertDialogFooter>
            <AlertDialogAction onPress={handleCloseSuccessDialog}>
              <Text className="text-white font-semibold">Aceptar</Text>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SafeAreaView>
  );
}
