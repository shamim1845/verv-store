"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";

import toast from "react-hot-toast";
import { Product } from "@/types";
import { formatPrice, formatRating, truncateText } from "@/lib/utils";
import { useCartStore } from "@/lib/store";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();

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

        <CardFooter className="p-4 pt-0">
          <Button onClick={handleAddToCart} className="w-full" size={"default"}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
