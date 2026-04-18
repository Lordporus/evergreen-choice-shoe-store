import React, { createContext, useContext, useReducer, useEffect, useMemo, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
  imageQuery: string;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  discountPercent: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; id: string; color: string; size: string }
  | { type: 'UPDATE_QTY'; id: string; color: string; size: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_PROMO'; code: string; discount: number };

const initialState: CartState = {
  items: [],
  promoCode: null,
  discountPercent: 0,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (i) => i.id === action.item.id && i.color === action.item.color && i.size === action.item.size
      );
      if (existingIndex > -1) {
        const newItems = [...state.items];
        newItems[existingIndex].quantity += action.item.quantity;
        return { ...state, items: newItems };
      }
      return { ...state, items: [...state.items, action.item] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.id === action.id && i.color === action.color && i.size === action.size)
        ),
      };
    case 'UPDATE_QTY':
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => !(i.id === action.id && i.color === action.color && i.size === action.size)
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id && i.color === action.color && i.size === action.size
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [], promoCode: null, discountPercent: 0 };
    case 'APPLY_PROMO':
      return { ...state, promoCode: action.code, discountPercent: action.discount };
    default:
      return state;
  }
};

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    try {
      const saved = localStorage.getItem('ec_cart');
      return saved ? JSON.parse(saved) : initial;
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('ec_cart', JSON.stringify(state));
  }, [state]);

  // Stable reference — prevents unnecessary re-renders of all consumers
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  
  const { state, dispatch } = context;

  // Memoize derived values — only recalculates when items or discount change
  const { subtotal, discount, shipping, total, itemCount } = useMemo(() => {
    const sub = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const disc = sub * (state.discountPercent / 100);
    const ship = sub >= 75 || sub === 0 ? 0 : 9.99;
    return {
      subtotal: sub,
      discount: disc,
      shipping: ship,
      total: sub - disc + ship,
      itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
    };
  }, [state.items, state.discountPercent]);

  return {
    items: state.items,
    promoCode: state.promoCode,
    discountPercent: state.discountPercent,
    subtotal,
    discount,
    shipping,
    total,
    itemCount,
    dispatch,
  };
};
