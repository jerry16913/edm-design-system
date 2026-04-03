"use client";

import { create } from "zustand";
import type { EdmBlock, ProductCard } from "../types";

function genId() {
  return `block-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface EdmEditorState {
  projectId: string | null;
  kvBlock: EdmBlock | null;
  productCardBlocks: EdmBlock[];
  footerBlock: EdmBlock | null;

  setProjectId: (id: string) => void;
  setKv: (imageUrl: string) => void;
  removeKv: () => void;
  setFooter: (imageUrl: string) => void;
  removeFooter: () => void;
  addProductCard: (card: ProductCard, imageUrl: string) => void;
  updateProductCard: (id: string, updates: Partial<ProductCard>) => void;
  removeProductCard: (id: string) => void;
  reorderProductCards: (activeId: string, overId: string) => void;
  setBlockLink: (blockId: string, linkUrl: string) => void;
  getAllBlocksOrdered: () => EdmBlock[];
  reset: () => void;
}

export const useEdmStore = create<EdmEditorState>((set, get) => ({
  projectId: null,
  kvBlock: null,
  productCardBlocks: [],
  footerBlock: null,

  setProjectId: (id) => set({ projectId: id }),

  setKv: (imageUrl) =>
    set({
      kvBlock: {
        id: get().kvBlock?.id || genId(),
        type: "kv",
        imageUrl,
        linkUrl: get().kvBlock?.linkUrl || "",
        sortOrder: 0,
      },
    }),

  removeKv: () => set({ kvBlock: null }),

  setFooter: (imageUrl) =>
    set({
      footerBlock: {
        id: get().footerBlock?.id || genId(),
        type: "footer",
        imageUrl,
        linkUrl: get().footerBlock?.linkUrl || "",
        sortOrder: 999,
      },
    }),

  removeFooter: () => set({ footerBlock: null }),

  addProductCard: (card, imageUrl) =>
    set((state) => ({
      productCardBlocks: [
        ...state.productCardBlocks,
        {
          id: card.id,
          type: "product_card" as const,
          imageUrl,
          linkUrl: card.linkUrl || "",
          sortOrder: state.productCardBlocks.length,
          productCard: card,
        },
      ],
    })),

  updateProductCard: (id, updates) =>
    set((state) => ({
      productCardBlocks: state.productCardBlocks.map((b) =>
        b.id === id && b.productCard
          ? { ...b, productCard: { ...b.productCard, ...updates } }
          : b
      ),
    })),

  removeProductCard: (id) =>
    set((state) => ({
      productCardBlocks: state.productCardBlocks
        .filter((b) => b.id !== id)
        .map((b, i) => ({ ...b, sortOrder: i })),
    })),

  reorderProductCards: (activeId, overId) =>
    set((state) => {
      const blocks = [...state.productCardBlocks];
      const oldIndex = blocks.findIndex((b) => b.id === activeId);
      const newIndex = blocks.findIndex((b) => b.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const [moved] = blocks.splice(oldIndex, 1);
      blocks.splice(newIndex, 0, moved);
      return {
        productCardBlocks: blocks.map((b, i) => ({ ...b, sortOrder: i })),
      };
    }),

  setBlockLink: (blockId, linkUrl) =>
    set((state) => {
      if (state.kvBlock?.id === blockId) {
        return { kvBlock: { ...state.kvBlock, linkUrl } };
      }
      if (state.footerBlock?.id === blockId) {
        return { footerBlock: { ...state.footerBlock, linkUrl } };
      }
      return {
        productCardBlocks: state.productCardBlocks.map((b) =>
          b.id === blockId ? { ...b, linkUrl } : b
        ),
      };
    }),

  getAllBlocksOrdered: () => {
    const state = get();
    const blocks: EdmBlock[] = [];
    if (state.kvBlock) blocks.push(state.kvBlock);
    blocks.push(
      ...state.productCardBlocks.sort((a, b) => a.sortOrder - b.sortOrder)
    );
    if (state.footerBlock) blocks.push(state.footerBlock);
    return blocks;
  },

  reset: () =>
    set({
      projectId: null,
      kvBlock: null,
      productCardBlocks: [],
      footerBlock: null,
    }),
}));
