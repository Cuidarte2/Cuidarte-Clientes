"use client";
import { create } from "zustand";
import { Cliente } from "../types/cliente";

interface StoreClienteState {
  loading: boolean;
  error: string | null;
  addCliente: (cliente: Cliente) => void;
}

const useClientes = create<StoreClienteState>((set) => ({
  loading: false,
  error: null,
  addCliente: async (cliente: Cliente) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Cliente/FormularioNuevoCliente`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
          },
          body: JSON.stringify(cliente),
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
}));

export default useClientes;
