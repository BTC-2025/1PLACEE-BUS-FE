"use client";

import Link from "next/link";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { type SellerListing } from "@/lib/sellerListing";
import { useBusinessShopping } from "@/stores/businessShopping";

export function ListingActions({ listing, compact = false, quantity = 1, fullWidth = false }: { listing: SellerListing; compact?: boolean; quantity?: number; fullWidth?: boolean }) {
  const [added, setAdded] = useState(false);
  const isSaved = useBusinessShopping((state) => state.wishlist.some((item) => item.id === listing.id));
  const toggleWishlist = useBusinessShopping((state) => state.toggleWishlist);
  const addToCart = useBusinessShopping((state) => state.addToCart);
  const inCart = useBusinessShopping((state) => state.cart.some((item) => item.listing.id === listing.id));
  const removeFromCart = useBusinessShopping((state) => state.removeFromCart);
  const product = listing;
  const cartHref = "/cart?mode=b2c";

  const iconButton = "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200";
  const widthClass = fullWidth ? " flex-1 justify-center" : "";
  const wishlist = (
    <button type="button" onClick={() => toggleWishlist(product)} aria-pressed={isSaved}
      aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
      className={compact ? iconButton + " absolute right-2 top-2 z-10" : iconButton}>
      <Heart className={isSaved ? "h-4 w-4 fill-rose-500 text-rose-500" : "h-4 w-4"} />
    </button>
  );
  const cartToggle = (
    <button type="button" aria-pressed={inCart} aria-label={inCart ? "Remove from cart" : listing.stock ? "Add to cart" : "Out of stock"}
      disabled={!inCart && listing.stock < 1}
      onClick={() => inCart ? removeFromCart(listing.id) : addToCart(product, 1)}
      className={"inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-blue-700 focus-visible:outline-offset-2 " +
        (inCart ? "bg-blue-700 text-white hover:bg-blue-800" : "bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40")}>
      {inCart ? <Check className="h-4 w-4" aria-hidden="true" /> : <ShoppingCart className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
  const cart = added && inCart ? (
    <Link href={cartHref} aria-label="Added to cart. View cart" className={"inline-flex items-center gap-2 rounded-xl bg-emerald-100 px-4 py-2 font-semibold text-emerald-900" + widthClass}>
      <Check className="h-4 w-4" />View cart
    </Link>
  ) : (
    <button type="button" disabled={listing.stock < 1} aria-label={listing.stock ? "Add to cart" : "Out of stock"}
      onClick={() => { addToCart(product, quantity); setAdded(true); }}
      className={"inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white" + widthClass + " disabled:opacity-40"}>
      <ShoppingCart className="h-4 w-4" />{listing.stock ? "Add to cart" : "Out of stock"}
    </button>
  );
  return <div className={fullWidth ? "flex flex-1 items-center gap-2" : "flex items-center gap-2"}>{wishlist}{compact ? cartToggle : cart}<span className="sr-only" role="status">{(compact ? inCart : added && inCart) && "Added to cart"}</span></div>;
}
