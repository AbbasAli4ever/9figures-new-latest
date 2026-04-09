'use client'

import { usePathname } from "next/navigation";
import { ConditionalFooter } from "@/components/ConditionalFooter";
import { Header } from "@/components/Header";

export default function ClientBody({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFulfillment = pathname === '/fulfillment';

  return (
    <body className="bg-[#0c112a] text-white">
      { !isFulfillment && <Header /> }
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
        { !isFulfillment && <ConditionalFooter /> }
      </div>
    </body>
  );
}