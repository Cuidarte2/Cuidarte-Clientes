"use client";
import { create } from "zustand";

interface StoreFondoPortadaState {
  loading: boolean;
  error: string | null;
  getFondo: () => Promise<string | undefined>;
  altaFondo: (fondo: string) => Promise<void>;
}

const useFondoPortada = create<StoreFondoPortadaState>((set) => ({
  loading: false,
  error: null,
  altaFondo: async (fondo: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/FondoPortada/Crear`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
          },
          body: JSON.stringify({ fondo }),
        }
      );
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Error al obtener los clientes");
      }
      const data = await response.json();
      console.log("Cliente agregado:", data);
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
    }
  },
    getFondo: async () => {
         try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/FondoPortada/Obtener`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
          },
          
        }
      );
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Error al obtener los clientes");
      }
      const data = await response.json();

      return data.url;
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      return undefined;
    }
    },
}));

export default useFondoPortada;
