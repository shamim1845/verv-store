import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import AddProductForm from "@/components/form/AddProductForm";

export const metadata: Metadata = {
  title: "Add Product | Verv Store",
};

export default function AddProductPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="flex items-center text-gray-600 hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          <p className="text-gray-600 mt-2">
            Fill in the details below to add a new product to the store.
          </p>
        </div>

        {/* Product Form */}
        <AddProductForm />
      </div>
    </div>
  );
}
