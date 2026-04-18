import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback, ReactNode } from 'react';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  imageQuery: string;
}

interface WishlistState {
  items: WishlistItem[];
}

type WishlistAction =
  | { type: 'ADD_TO_WISHLIST'; item: WishlistItem }
  | { type: 'REMOVE_FROM_WISHLIST'; id: string }
  | { type: 'TOGGLE_WISHLIST'; item: WishlistItem };

const initialState: WishlistState = {
  items: [],
};

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST':
      if (state.items.some((i) => i.id === action.item.id)) return state;
      return { ...state, items: [...state.items, action.item] };
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case 'TOGGLE_WISHLIST':
      if (state.items.some((i) => i.id === action.item.id)) {
        return { ...state, items: state.items.filter((i) => i.id !== action.item.id) };
      }
      return { ...state, items: [...state.items, action.item] };
    default:
      return state;
  }
};

const WishlistContext = createContext<{
  state: WishlistState;
  dispatch: React.Dispatch<WishlistAction>;
} | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState, (initial) => {
    try {
      const saved = localStorage.getItem('ec_wishlist');
      return saved ? JSON.parse(saved) : initial;
    } catch (e) {
      console.error('Failed to load wishlist from localStorage', e);
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('ec_wishlist', JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  
  const { state, dispatch } = context;
  
  const isWishlisted = useCallback(
    (id: string) => state.items.some((i) => i.id === id),
    [state.items]
  );
  const wishlistCount = state.items.length;

  return {
    items: state.items,
    isWishlisted,
    wishlistCount,
    dispatch,
  };
};
