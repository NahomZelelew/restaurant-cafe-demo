import { createContext, useContext } from 'react';

const CartContext = createContext();

export { CartContext };
export const useCartContext = () => useContext(CartContext);