import React from "react";
import { Metadata } from "next";
import Favourite from "@/components/favourite/Favourite";

export const metadata: Metadata = {
  title: "Favourite | Verv Store",
};

const FacouritePage = () => {
  return <Favourite />;
};

export default FacouritePage;
