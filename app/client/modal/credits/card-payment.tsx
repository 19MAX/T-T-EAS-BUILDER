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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { useCredits } from "@/hooks/example/useCredits";
import { useAuth } from "@/providers/AuthProvider";
import { useToast } from "@/providers/ToastProvider";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CardPaymentScreen() {
  const { paqueteId, cantidad, precio } = useLocalSearchParams<{
    paqueteId: string;
    cantidad: string;
    precio: string;
  }>();
  const router = useRouter();
  const toast = useToast();

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const { buyLoading, buyCredits, resetBuyState } = useCredits(
    () => {
      setShowSuccessDialog(true);
    },
    (error) => {
      toast.error(error || "Error al procesar el pago");
      resetBuyState();
    }
  );

  // Formatear número de tarjeta (#### #### #### ####)
  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, "");
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(" ") : cleaned;
  };

  // Formatear fecha de expiración (MM/YY)
  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\s/g, "");
    if (cleaned.length <= 16) {
      setCardNumber(formatCardNumber(cleaned));
    }
  };

  const handleExpiryDateChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 4) {
      setExpiryDate(formatExpiryDate(cleaned));
    }
  };

  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 4) {
      setCvv(cleaned);
    }
  };

  const isFormValid = () => {
    return (
      cardNumber.replace(/\s/g, "").length === 16 &&
      cardName.trim().length > 0 &&
      expiryDate.length === 5 &&
      cvv.length >= 3
    );
  };

// Dentro del componente
const { user } = useAuth();
  const handlePayment = async () => {

    if (!isFormValid()) {
      toast.error("Por favor completa todos los campos correctamente");
      return;
    }
  
    if (!user?.id) {
      toast.error("Usuario no autenticado");
      return;
    }
  
    Keyboard.dismiss();
    
    // Simular procesamiento del pago con userId
    await buyCredits(paqueteId, user.id);
  };

  const handleCloseSuccessDialog = () => {
    setShowSuccessDialog(false);
    resetBuyState();
    // Volver a la pantalla de compra de créditos
    router.back();
    router.back();
  };

  // Detectar tipo de tarjeta
  const getCardType = () => {
    const number = cardNumber.replace(/\s/g, "");
    if (number.startsWith("4")) return { name: "Visa", color: "#1A1F71" };
    if (number.startsWith("5")) return { name: "Mastercard", color: "#EB001B" };
    if (number.startsWith("3")) return { name: "Amex", color: "#006FCF" };
    return null;
  };

  const cardType = getCardType();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="px-4 py-6 border-b border-border">
          <Text className="text-2xl font-bold mb-2">Datos de la Tarjeta</Text>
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

        {/* Card Preview */}
        <View className="px-4 py-6">
          <View 
            className="rounded-2xl p-6 shadow-lg"
            style={{
              backgroundColor: cardType?.color || "#6366f1",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <View className="flex-row justify-between items-start mb-8">
              <Ionicons name="card" size={32} color="rgba(255,255,255,0.9)" />
              {cardType && (
                <View className="bg-white/20 px-3 py-1 rounded-md">
                  <Text className="text-white font-bold text-xs uppercase">
                    {cardType.name}
                  </Text>
                </View>
              )}
            </View>
            <Text className="text-white text-xl font-mono mb-6 tracking-widest">
              {cardNumber || "#### #### #### ####"}
            </Text>
            <View className="flex-row justify-between">
              <View className="flex-1">
                <Text className="text-white/70 text-xs mb-1 uppercase">Titular</Text>
                <Text className="text-white font-semibold text-base">
                  {cardName || "NOMBRE COMPLETO"}
                </Text>
              </View>
              <View>
                <Text className="text-white/70 text-xs mb-1 uppercase">Vence</Text>
                <Text className="text-white font-semibold text-base">
                  {expiryDate || "MM/YY"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Form */}
        <View className="px-4 pb-6 gap-4">
          {/* Card Number */}
          <View className="gap-2">
            <Label nativeID="cardNumber">Número de Tarjeta</Label>
            <Input
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChangeText={handleCardNumberChange}
              keyboardType="numeric"
              maxLength={19}
              aria-labelledby="cardNumber"
              editable={!buyLoading}
            />
          </View>

          {/* Card Holder Name */}
          <View className="gap-2">
            <Label nativeID="cardName">Nombre del Titular</Label>
            <Input
              placeholder="JUAN PÉREZ"
              value={cardName}
              onChangeText={setCardName}
              autoCapitalize="characters"
              aria-labelledby="cardName"
              editable={!buyLoading}
            />
          </View>

          {/* Expiry Date and CVV */}
          <View className="flex-row gap-3">
            <View className="flex-1 gap-2">
              <Label nativeID="expiryDate">Fecha de Expiración</Label>
              <Input
                placeholder="MM/YY"
                value={expiryDate}
                onChangeText={handleExpiryDateChange}
                keyboardType="numeric"
                maxLength={5}
                aria-labelledby="expiryDate"
                editable={!buyLoading}
              />
            </View>
            <View className="flex-1 gap-2">
              <Label nativeID="cvv">CVV</Label>
              <Input
                placeholder="123"
                value={cvv}
                onChangeText={handleCvvChange}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                aria-labelledby="cvv"
                editable={!buyLoading}
              />
            </View>
          </View>

          {/* Security Info */}
          <View className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex-row items-start gap-3 mt-2">
            <Ionicons name="shield-checkmark" size={20} color="#3b82f6" />
            <View className="flex-1">
              <Text className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                Pago 100% Seguro
              </Text>
              <Text className="text-xs text-blue-700 dark:text-blue-200">
                Tu información está protegida con encriptación SSL de 256 bits. No almacenamos datos de tarjetas.
              </Text>
            </View>
          </View>

          {/* Cards Accepted */}
          <View className="flex-row items-center justify-center gap-4 py-4">
            <View className="bg-white dark:bg-gray-800 rounded px-3 py-2 shadow-sm">
              <Text className="text-xs font-semibold text-gray-700 dark:text-gray-300">VISA</Text>
            </View>
            <View className="bg-white dark:bg-gray-800 rounded px-3 py-2 shadow-sm">
              <Text className="text-xs font-semibold text-gray-700 dark:text-gray-300">MASTERCARD</Text>
            </View>
            <View className="bg-white dark:bg-gray-800 rounded px-3 py-2 shadow-sm">
              <Text className="text-xs font-semibold text-gray-700 dark:text-gray-300">AMEX</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View className="px-4 py-4 border-t border-border bg-background">
        <Button
          onPress={handlePayment}
          disabled={!isFormValid() || buyLoading}
          className="w-full"
        >
          {buyLoading ? (
            <View className="flex-row items-center gap-2">
              <Text className="font-semibold">Procesando pago...</Text>
            </View>
          ) : (
            <View className="flex-row items-center justify-center gap-2">
              <Ionicons name="lock-closed" size={18} color="white" />
              <Text className="font-semibold">Pagar ${precio}</Text>
            </View>
          )}
        </Button>
      </View>

      {/* Success Dialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <View className="items-center mb-4">
              <View className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full items-center justify-center">
                <Ionicons name="checkmark-circle" size={48} color="#10b981" />
              </View>
            </View>
            <AlertDialogTitle className="text-center text-xl">
              ¡Pago Exitoso!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Tu compra de {cantidad} créditos ha sido procesada exitosamente. Los créditos ya están disponibles en tu cuenta.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <View className="py-6 items-center">
            <View className="bg-green-50 dark:bg-green-900/20 px-8 py-4 rounded-xl border-2 border-green-200 dark:border-green-800">
              <Text className="text-3xl font-bold text-green-600 dark:text-green-400 text-center">
                +{cantidad}
              </Text>
              <Text className="text-sm text-muted-foreground text-center mt-1">
                Créditos agregados
              </Text>
            </View>
          </View>

          <AlertDialogFooter>
            <AlertDialogAction onPress={handleCloseSuccessDialog}>
              <Text className="font-semibold">Aceptar</Text>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SafeAreaView>
  );
}