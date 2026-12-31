"use client";

import { useCallback, useEffect, useState } from "react";
import QuoteModal from "./QuoteModal";

// Any "Get a Quote" button: opens the one shared modal.
export function QuoteButton({ product = "", className = "", onClick, children }) {
  return (
    <button
      type="button"
      className={`cursor-pointer ${className}`}
      onClick={() => {
        onClick?.();
        window.dispatchEvent(new CustomEvent("open-quote", { detail: product }));
      }}
    >
      {children}
    </button>
  );
}

// Rendered once in app/layout.js
export function QuoteModalHost() {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState("");
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const show = (event) => {
      setProduct(event.detail);
      setOpen(true);
    };
    window.addEventListener("open-quote", show);
    return () => window.removeEventListener("open-quote", show);
  }, []);

  return <QuoteModal open={open} onClose={close} product={product} />;
}
