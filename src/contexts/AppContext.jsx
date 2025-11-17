import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  user: null,
  wishlist: [],
  products: [],
  loading: false
};

// Actions
const ACTIONS = {
  SET_USER: 'SET_USER',
  SET_WISHLIST: 'SET_WISHLIST',
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_LOADING: 'SET_LOADING',
  ADD_TO_WISHLIST: 'ADD_TO_WISHLIST',
  REMOVE_FROM_WISHLIST: 'REMOVE_FROM_WISHLIST'
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };
    
    case ACTIONS.SET_WISHLIST:
      return { ...state, wishlist: action.payload };
    
    case ACTIONS.SET_PRODUCTS:
      return { ...state, products: action.payload };
    
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.ADD_TO_WISHLIST:
      const updatedWishlistAdd = [...state.wishlist, action.payload];
      localStorage.setItem('dermamind-wishlist', JSON.stringify(updatedWishlistAdd));
      return { ...state, wishlist: updatedWishlistAdd };
    
    case ACTIONS.REMOVE_FROM_WISHLIST:
      const updatedWishlistRemove = state.wishlist.filter(item => item.id !== action.payload);
      localStorage.setItem('dermamind-wishlist', JSON.stringify(updatedWishlistRemove));
      return { ...state, wishlist: updatedWishlistRemove };
    
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('dermamind-wishlist');
    if (savedWishlist) {
      dispatch({ type: ACTIONS.SET_WISHLIST, payload: JSON.parse(savedWishlist) });
    }

    const savedUser = localStorage.getItem('dermamind-current-user');
    if (savedUser) {
      dispatch({ type: ACTIONS.SET_USER, payload: JSON.parse(savedUser) });
    }
  }, []);

  // Actions
  const setUser = (user) => {
    dispatch({ type: ACTIONS.SET_USER, payload: user });
  };

  const setProducts = (products) => {
    dispatch({ type: ACTIONS.SET_PRODUCTS, payload: products });
  };

  const setLoading = (loading) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: loading });
  };

  const addToWishlist = (product) => {
    dispatch({ type: ACTIONS.ADD_TO_WISHLIST, payload: product });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: ACTIONS.REMOVE_FROM_WISHLIST, payload: productId });
  };

  const isInWishlist = (productId) => {
    return state.wishlist.some(item => item.id === productId);
  };

  const value = {
    ...state,
    setUser,
    setProducts,
    setLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use app context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};