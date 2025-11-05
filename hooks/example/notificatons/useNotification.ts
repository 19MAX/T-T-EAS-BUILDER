import { api } from "@/providers/AuthProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export interface Notificacion {
  id?: string;
  usuarioId?: string;
  titulo?: string;
  mensaje?: string;
  tipo?: string;
  leida?: boolean;
  fechaCreacion?: string;
}

interface CreateNotificationPayload {
  usuarioId: string;
  titulo: string;
  mensaje: string;
  tipo?: string;
}

export const useNotifications = () => {
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  // Obtener todas las notificaciones
  const {
    data: notificaciones = [],
    isLoading: loading,
    error: queryError,
    refetch,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      try {
        const response = await api.notificaciones.obtenerNotificaciones();
        return response.data || [];
      } catch (err: any) {
        console.error("Error al obtener notificaciones:", err);
        throw err;
      }
    },
  });

  // Crear notificación
  const createNotificationMutation = useMutation({
    mutationFn: async (payload: CreateNotificationPayload) => {
      const response = await api.notificaciones.crearNotificacion(payload);
      return response.data;
    },
    onSuccess: () => {
      // Invalidar y refetch las notificaciones
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (err: any) => {
      console.error("Error al crear notificación:", err);
      setError(err.response?.data?.message || "Error al crear notificación");
    },
  });

  // Marcar como leída
  const markAsReadMutation = useMutation({
    mutationFn: async (notificationId: string) => {
      const response = await api.notificaciones.marcarNotificacionComoLeida(notificationId);
      return response.data;
    },
    onSuccess: (_, notificationId) => {
      // Actualizar el caché optimísticamente
      queryClient.setQueryData(["notifications"], (old: Notificacion[] = []) => {
        return old.map((notif) =>
          notif.id === notificationId ? { ...notif, leida: true } : notif
        );
      });
    },
    onError: (err: any) => {
      console.error("Error al marcar como leída:", err);
      setError(err.response?.data?.message || "Error al marcar como leída");
    },
  });

  // Notificar a favoritos
  const notifyFavoritesMutation = useMutation({
    mutationFn: async (payload: { titulo: string; mensaje: string; tipo?: string }) => {
      const response = await api.notificaciones.notificarAFavoritos(payload);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (err: any) => {
      console.error("Error al notificar a favoritos:", err);
      setError(err.response?.data?.message || "Error al notificar a favoritos");
    },
  });

  // Funciones helper
  const createNotification = async (payload: CreateNotificationPayload) => {
    setError(null);
    return createNotificationMutation.mutateAsync(payload);
  };

  const markAsRead = async (notificationId: string) => {
    setError(null);
    return markAsReadMutation.mutateAsync(notificationId);
  };

  const notifyFavorites = async (payload: { titulo: string; mensaje: string; tipo?: string }) => {
    setError(null);
    return notifyFavoritesMutation.mutateAsync(payload);
  };

  // Estadísticas de notificaciones
  const unreadCount = notificaciones.filter((n) => !n.leida).length;
  const hasUnread = unreadCount > 0;

  // Ordenar notificaciones por fecha (más recientes primero)
  const sortedNotifications = [...notificaciones].sort((a, b) => {
    const dateA = new Date(a.fechaCreacion || 0).getTime();
    const dateB = new Date(b.fechaCreacion || 0).getTime();
    return dateB - dateA;
  });

  return {
    // Data
    notificaciones: sortedNotifications,
    unreadCount,
    hasUnread,

    // States
    loading,
    error: error || (queryError as any)?.message || null,
    isCreating: createNotificationMutation.isPending,
    isMarkingAsRead: markAsReadMutation.isPending,
    isNotifyingFavorites: notifyFavoritesMutation.isPending,

    // Functions
    createNotification,
    markAsRead,
    notifyFavorites,
    refetch,
    clearError: () => setError(null),
  };
};