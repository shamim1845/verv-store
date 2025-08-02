"use client";

import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { Heart, ShoppingCartIcon, Trash2 } from "lucide-react";
import { useCartStore, useFavouriteStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";

export default function Favourite() {
  const { favouriteItems, removeFavouriteItem, clearFavourite } =
    useFavouriteStore();
  const { addItem } = useCartStore();

  // Handler function
  const handleRemoveItem = (productId: number) => {
    removeFavouriteItem(productId);
    toast.success("Item successfully removed from favourites");
  };

  const handleAddToCartItem = (product: Product) => {
    addItem(product);
    removeFavouriteItem(product.id);

    toast.success(`${product.title} added to cart`);
  };

  const handleClearFavourite = () => {
    clearFavourite();
    toast.success("Favourite cleared");
  };

  if (favouriteItems?.length === 0) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your Favourite List Awaits!
            </h2>
            <p className="text-gray-600 mb-6">
              It&apos;s time to start filling your favourite list with the
              things you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Our Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Favourite Items</h1>
          <button
            onClick={handleClearFavourite}
            className="text-red-600 hover:text-red-700 font-medium cursor-pointer"
          >
            Clear Favourites
          </button>
        </div>

        {/* Favourite Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Favourite Items ({favouriteItems?.length})
            </h2>
            <div className="space-y-4">
              {favouriteItems?.map((item) => (
                <div
                  key={item?.id}
                  className="flex flex-col lg:flex-row justify-start sm:items-start lg:items-center gap-5 p-4 border border-gray-200 rounded-lg"
                >
                  {/* Item Info Left */}
                  <div className="flex-1">
                    {/* Product Image */}
                    <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain p-2"
                        sizes="80px"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 capitalize">
                        {item.category}
                      </p>
                      <p className="text-base font-bold text-gray-900">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Item Controller Right */}
                  <div className="flex items-center justify-between gap-10">
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {/* Cart Button */}
                    <button
                      onClick={() => handleAddToCartItem(item)}
                      className="p-2 text-gray-700 hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
                    >
                      <ShoppingCartIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
