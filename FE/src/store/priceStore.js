import { create } from "zustand";

export const usePriceStore = create((set) => ({
  price: null,
  history: [],

  setPrice: (newPrice) =>
    set((state) => ({
      price: newPrice,
      history: [...state.history, newPrice],
    })),
})); 
