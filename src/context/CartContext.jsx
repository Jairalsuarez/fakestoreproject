import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CART_KEY = "fakestore-cart";

const CartContext = createContext(null);

const initialState = {
  items: [],
  isCartOpen: false,
};

function addItem(items, product) {
  const item = items.find((current) => current.id === product.id);

  if (!item) {
    return [...items, { ...product, quantity: 1 }];
  }

  return items.map((current) =>
    current.id === product.id
      ? { ...current, quantity: current.quantity + 1 }
      : current,
  );
}

function updateQuantity(items, id, change) {
  return items
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + change } : item,
    )
    .filter((item) => item.quantity > 0);
}

function cartReducer(state, action) {
  switch (action.type) {
    case "LOAD_CART":
      return { ...state, items: action.payload };
    case "ADD_TO_CART":
      return {
        ...state,
        isCartOpen: true,
        items: addItem(state.items, action.payload),
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case "INCREASE_QUANTITY":
      return {
        ...state,
        items: updateQuantity(state.items, action.payload, 1),
      };
    case "DECREASE_QUANTITY":
      return {
        ...state,
        items: updateQuantity(state.items, action.payload, -1),
      };
    case "TOGGLE_CART":
      return { ...state, isCartOpen: !state.isCartOpen };
    case "CLOSE_CART":
      return { ...state, isCartOpen: false };
    default:
      return state;
  }
}

function readStoredCart() {
  try {
    const savedCart = localStorage.getItem(CART_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    dispatch({ type: "LOAD_CART", payload: readStoredCart() });
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const totals = useMemo(
    () =>
      state.items.reduce(
        (result, item) => ({
          totalItems: result.totalItems + item.quantity,
          totalPrice: result.totalPrice + item.price * item.quantity,
        }),
        { totalItems: 0, totalPrice: 0 },
      ),
    [state.items],
  );

  const value = {
    items: state.items,
    isCartOpen: state.isCartOpen,
    totalItems: totals.totalItems,
    totalPrice: totals.totalPrice,
    addToCart: (product) => dispatch({ type: "ADD_TO_CART", payload: product }),
    removeFromCart: (id) => dispatch({ type: "REMOVE_FROM_CART", payload: id }),
    increaseQuantity: (id) => dispatch({ type: "INCREASE_QUANTITY", payload: id }),
    decreaseQuantity: (id) => dispatch({ type: "DECREASE_QUANTITY", payload: id }),
    toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
    closeCart: () => dispatch({ type: "CLOSE_CART" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return context;
}
