import React from "react";
import { Metadata } from "next";
import Cart from "@/components/cart/Cart";

export const metadata: Metadata = {
  title: "Cart | Verv Store",
};

const CartPage = () => {
  return <Cart />;
};

export default CartPage;
