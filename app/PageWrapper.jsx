"use client";

import { usePathname } from "next/navigation";

export default function PageWrapper({ children }) {
  const isHome = usePathname() === "/";

  return (
    <div className={`flex-1 ${isHome ? "" : "pt-28 lg:pt-28"}`}>
      {children}
    </div>
  );
}