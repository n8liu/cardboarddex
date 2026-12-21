"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { StoredBinder, StoredBinderPage } from "@/types/binder";

const BINDER_STORAGE_KEY = "cardboarddex_binder";
export const SLOTS_PER_PAGE = 9; // 3x3 standard 9-pocket collector's sleeve

function createEmptyPage(index: number): StoredBinderPage {
  return {
    id: `page-${Date.now()}-${index}`,
    name: `Page ${index + 1}`,
    slots: {},
  };
}

function getDefaultBinder(): StoredBinder {
  return {
    version: 1,
    name: "My Collection Binder",
    pages: [createEmptyPage(0), createEmptyPage(1)],
  };
}

interface BinderContextType {
  binder: StoredBinder;
  activePageIndex: number;
  setActivePageIndex: (index: number) => void;
  addCardToSlot: (pageIndex: number, slotIndex: number, cardId: string) => void;
  removeCardFromSlot: (pageIndex: number, slotIndex: number) => void;
  moveCard: (fromPage: number, fromSlot: number, toPage: number, toSlot: number) => void;
  addPage: () => void;
  removePage: (pageIndex: number) => void;
  setBinderName: (name: string) => void;
  clearBinder: () => void;
  totalCardCount: number;
  allCardIds: string[];
  slotCardIds: string[];
  quickAddCard: (cardId: string) => { pageIndex: number; slotIndex: number } | null;
  isCardInBinder: (cardId: string) => boolean;
  findCardSlot: (cardId: string) => { pageIndex: number; slotIndex: number } | null;
  isHydrated: boolean;
}

function sanitizeBinder(raw: unknown): StoredBinder | null {
  const parsed = raw as { name?: unknown; pages?: unknown } | null;
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.pages) || parsed.pages.length === 0) return null;
  return {
    version: 1,
    name: typeof parsed.name === "string" && parsed.name ? parsed.name : "My Collection Binder",
    pages: parsed.pages.map((p: any, idx: number) => {
      const cleanSlots: Record<number, string> = {};
      if (p && typeof p.slots === "object" && p.slots) {
        for (const [k, v] of Object.entries(p.slots)) {
          const sNum = parseInt(k, 10);
          if (!isNaN(sNum) && sNum >= 0 && sNum < SLOTS_PER_PAGE && typeof v === "string" && v.trim()) {
            cleanSlots[sNum] = v.trim();
          }
        }
      }
      return {
        id: p?.id || `page-${idx}`,
        name: p?.name || `Page ${idx + 1}`,
        slots: cleanSlots,
      };
    }),
  };
}

const BinderContext = createContext<BinderContextType | null>(null);

export function BinderProvider({ children }: { children: React.ReactNode }) {
  const [binder, setBinder] = useState<StoredBinder>(getDefaultBinder);
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const lastWritten = useRef<string | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(BINDER_STORAGE_KEY);
      if (stored) {
        const clean = sanitizeBinder(JSON.parse(stored));
        if (clean) {
          lastWritten.current = JSON.stringify(clean);
          setBinder(clean);
        }
      }
    } catch (err) {
      console.error("[BinderContext] Error reading binder from localStorage:", err);
    } finally {
      setIsHydrated(true);
    }

    // Cross-tab sync only; this tab persists through the effect below.
    const handleSync = () => {
      try {
        const stored = localStorage.getItem(BINDER_STORAGE_KEY);
        if (!stored) return;
        const clean = sanitizeBinder(JSON.parse(stored));
        if (!clean) return;
        lastWritten.current = JSON.stringify(clean);
        setBinder(clean);
      } catch (err) {
        console.warn("[BinderContext] Ignoring unreadable binder sync:", err);
      }
    };

    window.addEventListener("storage", handleSync);
    return () => window.removeEventListener("storage", handleSync);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const clean = sanitizeBinder(binder);
    if (!clean) return;
    const raw = JSON.stringify(clean);
    if (raw === lastWritten.current) return;
    lastWritten.current = raw;
    try {
      localStorage.setItem(BINDER_STORAGE_KEY, raw);
    } catch (err) {
      console.error("[BinderContext] Failed persisting to localStorage:", err);
    }
  }, [binder, isHydrated]);

  // Every filled slot's ID (duplicates kept), sorted; identity changes only with the multiset.
  const slotKey = useMemo(
    () => binder.pages.flatMap((p) => Object.values(p.slots).filter(Boolean)).sort().join("\u0000"),
    [binder]
  );
  const slotCardIds = useMemo(() => (slotKey ? slotKey.split("\u0000") : []), [slotKey]);
  const allCardIds = useMemo(() => Array.from(new Set(slotCardIds)), [slotCardIds]);
  const totalCardCount = slotCardIds.length;

  const addCardToSlot = useCallback((pageIndex: number, slotIndex: number, cardId: string) => {
    if (!cardId) return;
    setBinder((prev) => {
      const newPages = [...prev.pages];
      if (pageIndex < 0 || pageIndex >= newPages.length) return prev;
      const targetPage = { ...newPages[pageIndex], slots: { ...newPages[pageIndex].slots } };
      targetPage.slots[slotIndex] = cardId;
      newPages[pageIndex] = targetPage;
      return { ...prev, pages: newPages };
    });
  }, []);

  const removeCardFromSlot = useCallback((pageIndex: number, slotIndex: number) => {
    setBinder((prev) => {
      const newPages = [...prev.pages];
      if (pageIndex < 0 || pageIndex >= newPages.length) return prev;
      const targetPage = { ...newPages[pageIndex], slots: { ...newPages[pageIndex].slots } };
      delete targetPage.slots[slotIndex];
      newPages[pageIndex] = targetPage;
      return { ...prev, pages: newPages };
    });
  }, []);

  const moveCard = useCallback((fromPage: number, fromSlot: number, toPage: number, toSlot: number) => {
    setBinder((prev) => {
      const newPages = [...prev.pages];
      if (fromPage < 0 || fromPage >= newPages.length || toPage < 0 || toPage >= newPages.length) {
        return prev;
      }

      const sourcePage = { ...newPages[fromPage], slots: { ...newPages[fromPage].slots } };
      const destPage =
        fromPage === toPage ? sourcePage : { ...newPages[toPage], slots: { ...newPages[toPage].slots } };

      const movingCardId = sourcePage.slots[fromSlot];
      const existingCardId = destPage.slots[toSlot];

      if (!movingCardId) return prev;

      // Perform swap
      if (existingCardId) {
        sourcePage.slots[fromSlot] = existingCardId;
      } else {
        delete sourcePage.slots[fromSlot];
      }
      destPage.slots[toSlot] = movingCardId;

      newPages[fromPage] = sourcePage;
      newPages[toPage] = destPage;
      return { ...prev, pages: newPages };
    });
  }, []);

  const addPage = useCallback(() => {
    setBinder((prev) => ({ ...prev, pages: [...prev.pages, createEmptyPage(prev.pages.length)] }));
    setActivePageIndex(binder.pages.length);
  }, [binder.pages.length]);

  const removePage = useCallback(
    (pageIndex: number) => {
      setBinder((prev) => {
        // Reset to 1 empty page rather than 0
        if (prev.pages.length <= 1) return { ...prev, pages: [createEmptyPage(0)] };
        return { ...prev, pages: prev.pages.filter((_, idx) => idx !== pageIndex) };
      });
      setActivePageIndex((curr) => Math.min(curr, Math.max(0, binder.pages.length - 2)));
    },
    [binder.pages.length]
  );

  const setBinderName = useCallback((name: string) => {
    setBinder((prev) => ({ ...prev, name: name.trim() || "My Collection Binder" }));
  }, []);

  const clearBinder = useCallback(() => {
    setBinder(getDefaultBinder());
    setActivePageIndex(0);
  }, []);

  const quickAddCard = useCallback(
    (cardId: string): { pageIndex: number; slotIndex: number } | null => {
      if (!cardId) return null;

      // Find first empty slot
      for (let pIdx = 0; pIdx < binder.pages.length; pIdx++) {
        const page = binder.pages[pIdx];
        for (let sIdx = 0; sIdx < SLOTS_PER_PAGE; sIdx++) {
          if (!page.slots[sIdx]) {
            addCardToSlot(pIdx, sIdx, cardId);
            return { pageIndex: pIdx, slotIndex: sIdx };
          }
        }
      }

      // If all slots across all pages are full, create a new page and place in slot 0
      const newPageIdx = binder.pages.length;
      addPage();
      addCardToSlot(newPageIdx, 0, cardId);
      return { pageIndex: newPageIdx, slotIndex: 0 };
    },
    [binder.pages, addCardToSlot, addPage]
  );

  const isCardInBinder = useCallback(
    (cardId: string): boolean => {
      if (!cardId) return false;
      return allCardIds.includes(cardId);
    },
    [allCardIds]
  );

  const findCardSlot = useCallback(
    (cardId: string): { pageIndex: number; slotIndex: number } | null => {
      if (!cardId) return null;
      for (let pIdx = 0; pIdx < binder.pages.length; pIdx++) {
        const page = binder.pages[pIdx];
        for (const [sKey, cid] of Object.entries(page.slots)) {
          if (cid === cardId) {
            return { pageIndex: pIdx, slotIndex: parseInt(sKey, 10) };
          }
        }
      }
      return null;
    },
    [binder.pages]
  );

  return (
    <BinderContext.Provider
      value={{
        binder,
        activePageIndex,
        setActivePageIndex,
        addCardToSlot,
        removeCardFromSlot,
        moveCard,
        addPage,
        removePage,
        setBinderName,
        clearBinder,
        totalCardCount,
        allCardIds,
        slotCardIds,
        quickAddCard,
        isCardInBinder,
        findCardSlot,
        isHydrated,
      }}
    >
      {children}
    </BinderContext.Provider>
  );
}

export function useBinder(): BinderContextType {
  const context = useContext(BinderContext);
  if (!context) {
    throw new Error("useBinder must be used within a BinderProvider");
  }
  return context;
}
