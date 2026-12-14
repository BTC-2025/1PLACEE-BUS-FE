import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SellerListing } from "@/lib/sellerListing";

export type SellerCartItem = { listing: SellerListing; quantity: number; checked: boolean };

type BusinessShopping = {
  cart: SellerCartItem[];
  wishlist: SellerListing[];
  addToCart: (listing: SellerListing, quantity?: number) => void;
  removeFromCart: (listingId: string) => void;
  setCart: (cart: SellerCartItem[]) => void;
  toggleWishlist: (listing: SellerListing) => void;
};

export const useBusinessShopping = create<BusinessShopping>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (listing, quantity = 1) => {
        if (listing.stock < 1) return;
        set(({ cart }) => {
          const found = cart.some((item) => item.listing.id === listing.id);
          return { cart: found
            ? cart.map((item) => item.listing.id === listing.id
              ? { ...item, listing, quantity: Math.min(item.quantity + quantity, listing.stock) }
              : item)
            : [...cart, { listing, quantity: Math.min(quantity, listing.stock), checked: true }] };
        });
      },
      removeFromCart: (listingId) => set(({ cart }) => ({ cart: cart.filter((item) => item.listing.id !== listingId) })),
      setCart: (cart) => set({ cart }),
      toggleWishlist: (listing) => set(({ wishlist }) => ({
        wishlist: wishlist.some((item) => item.id === listing.id)
          ? wishlist.filter((item) => item.id !== listing.id)
          : [...wishlist, listing],
      })),
    }),
    { name: "1placee-business-seller-shopping" },
  ),
);
