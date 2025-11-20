import React, { createContext, useEffect, useState } from 'react'
import { food_list } from '../assets/assets'
export const StoreContext=createContext(null)
const StoreContextProvider = (props) => {
    const [cartItem,setCartItem]=useState({});
    const addToCart = (itemId) => {
  setCartItem((prev) => ({
    ...prev,
    [itemId]: prev[itemId] ? prev[itemId] + 1 : 1,
  }));
};

const removeFromCart = (itemId) => {
  setCartItem((prev) => {
    if (!prev[itemId]) return prev;
    const updated = { ...prev, [itemId]: prev[itemId] - 1 };
    if (updated[itemId] === 0) delete updated[itemId];
    return updated;
  });
};
    useEffect(()=>{
        console.log(cartItem);
    },[cartItem])
    const contextValue={
        food_list,
        cartItem,
        setCartItem,
        addToCart,
        removeFromCart
    }
  return (
    
      <StoreContext.Provider value={contextValue}>{props.children}</StoreContext.Provider>
    
  )
}

export default StoreContextProvider
