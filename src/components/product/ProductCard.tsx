"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";

import toast from "react-hot-toast";
import { Product } from "@/types";
import { cn, formatPrice, formatRating, truncateText } from "@/lib/utils";
import { useCartStore, useFavouriteStore } from "@/lib/store";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { addFavouriteItem, favouriteItems } = useFavouriteStore();

  // Find product is already added in favourite list or not
  const isFavourite = favouriteItems?.find((item) => item?.id === product?.id);

  // Handler function
  const handleAddToFavourite = (e: React.MouseEvent) => {
    e.preventDefault();

    if (product && !isFavourite) {
      addFavouriteItem(product);
      toast.success(`${product.title} added to favourites!`);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();

    addItem(product);
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group hover:shadow-md transition-all duration-200 overflow-hidden">
        <CardHeader className="p-0">
          <div className="aspect-square relative overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-4 group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </CardHeader>

        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-1">
            {truncateText(product.title, 60)}
          </h3>

          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600">
                {formatRating(product.rating.rate)}
              </span>
            </div>
          </div>

          <Badge variant="secondary" className="mb-3 capitalize">
            {product.category}
          </Badge>
        </CardContent>

        <CardFooter className="p-4 pt-0 gap-5">
          {/* Cart Button */}
          <Button onClick={handleAddToCart} className="flex-1" size={"default"}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>

          {/* AddToFavourite button */}
          <Button
            variant={"ghost"}
            onClick={handleAddToFavourite}
            className={cn(
              "px-3.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors",
              {
                "border-red-500 cursor-not-allowed": isFavourite,
              }
            )}
          >
            <Heart
              className={cn("h-5 w-5 text-gray-600", {
                "fill-red-600 text-white": isFavourite,
              })}
            />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
