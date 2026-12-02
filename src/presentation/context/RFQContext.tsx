import React, { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Product } from '../../domain/entities/Product';
import { RFQItem } from '../../domain/entities/RFQItem';

interface RFQContextType {
  items: RFQItem[];
  totalItemCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number, notes?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateNotes: (productId: string, notes: string) => void;
  clearRFQ: () => void;
  isInRFQ: (productId: string) => boolean;
}

const RFQContext = createContext<RFQContextType | undefined>(undefined);

const STORAGE_KEY = 'ambica_rfq_cart';

export const RFQProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<RFQItem[]>([]);
  const hasLoadedRef = useRef(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(item => item && item.product && item.product.id);
          if (valid.length > 0) {
            setItems(valid);
          }
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      hasLoadedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !hasLoadedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save RFQ state', e);
    }
  }, [items]);

  const totalItemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((product: Product, quantity = 1, notes = '') => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity, notes: notes || item.notes }
            : item
        );
      }
      return [...prev, { product, quantity, notes, addedAt: new Date().toISOString() }];
    });
    setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.product.id !== productId));
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const updateNotes = useCallback((productId: string, notes: string) => {
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, notes } : item
      )
    );
  }, []);

  const clearRFQ = useCallback(() => {
    setItems([]);
  }, []);

  const isInRFQ = useCallback(
    (productId: string) => items.some(item => item?.product?.id === productId),
    [items]
  );

  const contextValue = useMemo(
    () => ({
      items,
      totalItemCount,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateNotes,
      clearRFQ,
      isInRFQ,
    }),
    [items, totalItemCount, isDrawerOpen, openDrawer, closeDrawer, addItem, removeItem, updateQuantity, updateNotes, clearRFQ, isInRFQ]
  );

  return (
    <RFQContext.Provider value={contextValue}>
      {children}
    </RFQContext.Provider>
  );
};

export const useRFQ = (): RFQContextType => {
  const context = useContext(RFQContext);
  if (!context) {
    throw new Error('useRFQ must be used within an RFQProvider');
  }
  return context;
};
