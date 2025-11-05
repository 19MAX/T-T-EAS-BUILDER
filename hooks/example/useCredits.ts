import { api } from "@/providers/AuthProvider";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { UserProfile } from "../profile/useUserProfile";

interface CreditPayload {
  ci: string;
  nombreCompleto: string;
  email: string;
  numeroContacto: string;
  urlFoto?: string | null;
}

interface UseCreditsResult {
  // Estados de compra
  buyLoading: boolean;
  buyError: string | null;
  buySuccess: boolean;
  
  // Estados de consumo
  consumeLoading: boolean;
  consumeError: string | null;
  consumeSuccess: boolean;
  contactNumber: string | null;
  
  // Funciones
  buyCredits: (paqueteId: string, userId: string) => Promise<void>;
  consumeCredit: (clienteId: string, payload: CreditPayload) => Promise<void>;
  resetBuyState: () => void;
  resetConsumeState: () => void;
}

// Pool de 10 números de teléfono para simulación
const PHONE_NUMBERS = [
  "+593 98 765 4321",
  "+593 99 123 4567",
  "+593 98 234 5678",
  "+593 99 876 5432",
  "+593 98 345 6789",
  "+593 99 987 6543",
  "+593 98 456 7890",
  "+593 99 234 5678",
  "+593 98 567 8901",
  "+593 99 345 6789",
];

// Función para obtener un número aleatorio del pool
const getRandomPhoneNumber = (): string => {
  const randomIndex = Math.floor(Math.random() * PHONE_NUMBERS.length);
  return PHONE_NUMBERS[randomIndex];
};

export const useCredits = (
  onBuySuccess?: () => void,
  onBuyError?: (error: string) => void,
  onConsumeSuccess?: (contactNumber: string) => void,
  onConsumeError?: (error: string) => void
): UseCreditsResult => {
  // Estados para compra
  const [buyLoading, setBuyLoading] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [buySuccess, setBuySuccess] = useState(false);

  // Estados para consumo
  const [consumeLoading, setConsumeLoading] = useState(false);
  const [consumeError, setConsumeError] = useState<string | null>(null);
  const [consumeSuccess, setConsumeSuccess] = useState(false);
  const [contactNumber, setContactNumber] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Función para comprar créditos (DEMO - sin API real)
  const buyCredits = async (paqueteId: string, userId: string) => {
    if (!paqueteId) {
      const errorMsg = "ID de paquete no proporcionado";
      setBuyError(errorMsg);
      onBuyError?.(errorMsg);
      return;
    }

    try {
      setBuyLoading(true);
      setBuyError(null);
      setBuySuccess(false);

      // Simular delay de red (1 segundo)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Simular compra exitosa - agregar 10 créditos
      queryClient.setQueryData(["userProfile"], (oldData: UserProfile | undefined) => {
        if (oldData) {
          return {
            ...oldData,
            creditosDisponibles: (oldData.creditosDisponibles ?? 0) + 10,
          };
        }
        return oldData;
      });

      // Crear notificación de compra exitosa
      try {
        await api.notificaciones.crearNotificacion({
          usuarioId: userId,
          titulo: "¡Créditos Comprados!",
          mensaje: "Has comprado 10 créditos exitosamente. Ya puedes usarlos para contactar trabajadores.",
          tipo: "credito",
        });
        
        // Invalidar notificaciones para que se actualicen
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
      } catch (notifError) {
        console.error("Error al crear notificación:", notifError);
        // No fallar la compra si falla la notificación
      }

      setBuySuccess(true);
      onBuySuccess?.();
    } catch (err: any) {
      console.error("Error al comprar créditos:", err);
      const errorMessage = "Error al comprar créditos";
      setBuyError(errorMessage);
      onBuyError?.(errorMessage);
    } finally {
      setBuyLoading(false);
    }
  };

  // Función para consumir un crédito (DEMO - sin API real)
  const consumeCredit = async (clienteId: string, payload: CreditPayload) => {
    if (!clienteId) {
      const errorMsg = "ID de cliente no proporcionado";
      setConsumeError(errorMsg);
      onConsumeError?.(errorMsg);
      return;
    }

    try {
      setConsumeLoading(true);
      setConsumeError(null);
      setConsumeSuccess(false);
      setContactNumber(null);

      // Simular delay de red (1.5 segundos)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Verificar si hay créditos disponibles
      const currentProfile = queryClient.getQueryData<UserProfile>(["userProfile"]);
      const creditosDisponibles = currentProfile?.creditosDisponibles ?? 0;

      if (creditosDisponibles <= 0) {
        throw new Error("No tienes créditos disponibles");
      }

      // Obtener un número aleatorio del pool
      const numeroContacto = getRandomPhoneNumber();
      
      setConsumeSuccess(true);
      setContactNumber(numeroContacto);

      // Actualizar el caché del perfil del usuario (restar 1 crédito)
      queryClient.setQueryData(["userProfile"], (oldData: UserProfile | undefined) => {
        if (oldData) {
          return {
            ...oldData,
            creditosDisponibles: Math.max((oldData.creditosDisponibles ?? 0) - 1, 0),
          };
        }
        return oldData;
      });

      onConsumeSuccess?.(numeroContacto);
    } catch (err: any) {
      console.error("Error al usar crédito:", err);
      const errorMessage = err.message || "Error al usar el crédito";
      setConsumeError(errorMessage);
      onConsumeError?.(errorMessage);
    } finally {
      setConsumeLoading(false);
    }
  };

  const resetBuyState = () => {
    setBuyLoading(false);
    setBuyError(null);
    setBuySuccess(false);
  };

  const resetConsumeState = () => {
    setConsumeLoading(false);
    setConsumeError(null);
    setConsumeSuccess(false);
    setContactNumber(null);
  };

  return {
    buyLoading,
    buyError,
    buySuccess,
    consumeLoading,
    consumeError,
    consumeSuccess,
    contactNumber,
    buyCredits,
    consumeCredit,
    resetBuyState,
    resetConsumeState,
  };
};