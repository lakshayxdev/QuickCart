import { create } from "zustand";
import { persist } from "zustand/middleware";

const MyCartStore = create(
  persist(
    (set) => ({
      cart: [],

      addItem: (product) => {
        set((state) => {
          const existingItem = state.cart.find(
            (item) => item.id === product.id
          );

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, qty: item.qty + 1 }
                  : item
              ),
            };
          }

          return {
            cart: [...state.cart, { ...product, qty: 1 }],
          };
        });
      },

      clearCart: () => {
        set({cart : []})
      },

      increaseQty: (clickedId) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === clickedId
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        }));
      },

      removeItem: (clickedId) => {
  set((state) => ({
    cart: state.cart.filter((item) => item.id !== clickedId),
  }));
},

      decreaseQty: (clickedId) => {
        set((state) => {
          const updatedCart = state.cart.map((item) =>
            item.id === clickedId
              ? { ...item, qty: item.qty - 1 }
              : item
          );

          return {
            cart: updatedCart.filter((item) => item.qty > 0),
          };
        });
      },
    }),
    {
      name: "quickcart-storage",
    }
  )
);

export default MyCartStore;

