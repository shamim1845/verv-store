"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api";
import { cn, formatPrice, formatRating } from "@/lib/utils";
import { useCartStore, useFavouriteStore } from "@/lib/store";
import toast from "react-hot-toast";

import { ArrowLeft, Star, ShoppingCart, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/ProductCard";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductDetails() {
  const params = useParams();
  const productId = Number(params.id);

  const { addItem } = useCartStore();
  const { addFavouriteItem, favouriteItems } = useFavouriteStore();

  // Fetch Product By Id
  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => api.getProduct(productId),
    enabled: !!productId,
  });

  // Fetch All products
  const { data: products = [], isLoading: isProductsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: api.getProducts,
  });

  // Find Related Products
  const relatedProducts = products?.filter(
    (item) => item?.category === product?.category && item.id !== product.id
  );

  // Find product is already added in favourite list or not
  const isFavourite = favouriteItems?.find((item) => item?.id === product?.id);

  // Handler function
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();

    if (product) {
      addItem(product);
      toast.success(`${product.title} added to cart!`);
    }
  };
  const handleAddToFavourite = (e: React.MouseEvent) => {
    e.preventDefault();

    if (product && !isFavourite) {
      addFavouriteItem(product);
      toast.success(`${product.title} added to favourites!`);
    }
  };

  // Loading state handle
  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <nav className="mb-8">
              <div className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                <div className="h-4 bg-gray-200 rounded w-28"></div>
              </div>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-200 rounded">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded"></div>
                <div className="h-6 bg-gray-200 rounded w-32"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="h-24 bg-gray-200 rounded"></div>
                <div className="w-full flex gap-3">
                  <div className="h-10 flex-1 bg-gray-200 rounded"></div>
                  <div className="h-10 w-10 bg-gray-200 rounded"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
                <div className="w-full flex gap-20 mt-10">
                  <div className="w-1/2 space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="w-1/2 space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-red-600">
              Failed to load product. Please try again.
            </p>
            <Link
              href="/"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            href="/"
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </nav>

        {/* Product Details */}
        <div className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-8"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-medium text-gray-700">
                    {formatRating(product.rating.rate)}
                  </span>
                  <span className="text-gray-500">
                    ({product.rating.count} reviews)
                  </span>
                </div>
              </div>
              <Badge className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium capitalize">
                {product.category}
              </Badge>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button
                size={"lg"}
                onClick={handleAddToCart}
                className="flex-1 !py-6.5 px-6 flex items-center justify-center cursor-pointer"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </Button>

              {/* AddToFavourite button */}
              <Button
                variant={"ghost"}
                size={"lg"}
                onClick={handleAddToFavourite}
                className={cn(
                  "!px-2.5 !h-auto !w-auto border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer",
                  {
                    "border-red-500 cursor-not-allowed": isFavourite,
                  }
                )}
              >
                <Heart
                  width={32}
                  height={32}
                  className={cn("!h-7 !w-7 text-gray-600", {
                    "fill-red-600 text-white": isFavourite,
                  })}
                />
              </Button>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Product Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Category:</span>
                  <p className="font-medium capitalize">{product.category}</p>
                </div>
                <div>
                  <span className="text-gray-500">Rating:</span>
                  <p className="font-medium">
                    {formatRating(product.rating.rate)} / 5
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Reviews:</span>
                  <p className="font-medium">{product.rating.count}</p>
                </div>
                <div>
                  <span className="text-gray-500">Price:</span>
                  <p className="font-medium">{formatPrice(product.price)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products By Category */}
        <>
          {/* Related Products Loading State */}
          {isProductsLoading && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Related Products
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gray-200 rounded mb-4"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-8 bg-gray-200 rounded"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Related Products Grid */}
          {!isProductsLoading && relatedProducts?.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Related Products
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </>
      </div>
    </div>
  );
}
