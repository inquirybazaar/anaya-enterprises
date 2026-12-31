"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";


function Wrapper({ className, children }) {
  return <div className={`flex-1 ${className}`}>{children}</div>;
}

function PathAwareWrapper({ children }) {
  const isHome = usePathname() === "/";

  return <Wrapper className={isHome ? "" : "pt-28 lg:pt-36"}>{children}</Wrapper>;
}

export default function PageWrapper({ children }) {
  return (
    <Suspense fallback={<Wrapper className="pt-28 lg:pt-36">{children}</Wrapper>}>
      <PathAwareWrapper>{children}</PathAwareWrapper>
    </Suspense>
  );
}