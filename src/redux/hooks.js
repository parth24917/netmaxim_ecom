import { useDispatch, useSelector } from 'react-redux';


export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;


export const useCart = () => useSelector((state) => state.cart.items);

export const useCartTotal = () => {
  const items = useCart();
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};


export const useIsInCart = (productId) => {
  const items = useCart();
  return items.some((item) => item.id === productId);
};