import { Metadata } from "next";
import { ProductGrid } from "@/components/product/ProductGrid";

export const metadata: Metadata = {
  title: "Products | Verv Store",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to Verv Store
          </h1>
          <p className="text-gray-600">
            Discover amazing products at great prices
          </p>
        </div>
        <ProductGrid />
      </main>
    </div>
  );
}
