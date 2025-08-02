import React from "react";
import Link from "next/link";
import { Store } from "lucide-react";

const Logo = () => {
  return (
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
        <span className="text-xs text-gray-500 -mt-1">Premium Shopping</span>
      </div>
    </Link>
  );
};

export default Logo;
