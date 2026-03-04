import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart as addToCartAction,
  updateQty as updateQtyAction,
  removeItem as removeItemAction,
  clearToast,
} from "../features/cart/cartSlice";

export function useCart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const toastMsg = useSelector((state) => state.cart.toastMsg);

  const cartCount = items.reduce((sum, i) => sum + i.qty, 0);

  useEffect(() => {
    if (toastMsg) {
      const t = setTimeout(() => dispatch(clearToast()), 2200);
      return () => clearTimeout(t);
    }
  }, [toastMsg, dispatch]);

  const addToCart = (product) => dispatch(addToCartAction(product));
  const updateQty = (id, delta) => dispatch(updateQtyAction({ id, delta }));
  const removeItem = (id) => dispatch(removeItemAction(id));

  return { cart: items, cartCount, addToCart, updateQty, removeItem, toastMsg };
}
