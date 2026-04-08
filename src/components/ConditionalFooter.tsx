"use client";

import { usePathname } from "next/navigation";
import { FooterSection } from "@/screens/HomePage/sections/FooterSection";

export const ConditionalFooter = (): JSX.Element | null => {
  const pathname = usePathname();
  if (pathname === "/sales") return null;
  return <FooterSection />;
};
