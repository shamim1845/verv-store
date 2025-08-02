import { Metadata } from "next";
import ProductDetails from "@/components/product/ProductDetails";

export const metadata: Metadata = {
  title: "Product Details | Verv Store",
};

export default function ProductDetailPage() {
  return <ProductDetails />;
}
