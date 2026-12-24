"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useRef } from "react";

export function MobileMenu({ tautan }: { tautan: { href: string; label: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const tutup = () => menu.current?.removeAttribute("open");
  return (
    <details ref={menu} className="relative lg:hidden" onKeyDown={(e) => e.key === "Escape" && tutup()}>
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden />
        <span className="sr-only">Menu</span>
      </summary>
      <nav aria-label="Menu seluler" className="absolute top-13 right-0 flex w-60 flex-col rounded-xl bg-krim p-2 text-sangrai shadow-xl">
        {tautan.map((t) => (
          <Link key={t.href} href={t.href} onClick={tutup} className="rounded-lg px-4 py-3 font-medium hover:bg-secondary">
            {t.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
