"use client";

import Link from "next/link";
import { ShoppingCart, Menu, Store, Sparkles } from "lucide-react";
import { useCartStore } from "@/lib/store";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const { getTotalItems } = useCartStore();

  // Navigation items
  const navigation = [
    { name: "Products", href: "/" },
    { name: "Add Product", href: "/add-product" },
    { name: "Cart", href: "/cart" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-900 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-900 p-2 rounded-lg">
                <Store className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-900 bg-clip-text text-transparent">
                Verv Store
              </span>
              <span className="text-xs text-gray-500 -mt-1">
                Premium Shopping
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-200 rounded-lg hover:bg-blue-50 group"
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-900/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative group p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart className="h-6 w-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
              {getTotalItems() > 0 && (
                <div className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium shadow-lg animate-pulse">
                  {getTotalItems()}
                </div>
              )}
            </Link>

            {/* Mobile menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="relative group p-2 rounded-full bg-transparent hover:bg-gray-100 transition-colors">
                    <Menu className="h-6 w-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
                    <span className="sr-only">Open menu</span>
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72">
                  <SheetHeader className="text-left">
                    <SheetTitle className="flex items-center space-x-3">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-900 p-2 rounded-lg">
                        <Store className="h-5 w-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-blue-600 to-purple-900 bg-clip-text text-transparent">
                        Verv Store
                      </span>
                    </SheetTitle>
                  </SheetHeader>

                  <div className="mt-8 space-y-2">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    ))}
                  </div>

                  {/* Mobile cart summary */}
                  <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <ShoppingCart className="h-5 w-5 text-blue-600" />
                        <span className="font-medium text-gray-900">Cart</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">
                          {getTotalItems()}{" "}
                          {getTotalItems() === 1 ? "item" : "items"}
                        </span>
                        <Sparkles className="h-4 w-4 text-purple-500" />
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
