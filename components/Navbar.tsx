"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold">
          <Image src="/logo.svg" alt="Logo" width={28} height={28} />
          <span>Next Sederhana</span>
        </Link>

        <button className="md:hidden rounded-xl border px-3 py-2" onClick={() => setOpen(v => !v)} aria-label="Buka menu">
          ☰
        </button>

        <ul className="hidden md:flex items-center gap-6">
          {nav.map(n => (
            <li key={n.href}>
              <Link
                href={n.href}
                className={`font-medium hover:text-indigo-600 transition ${pathname === n.href ? "text-indigo-600" : "text-slate-700"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <ul className="mx-auto max-w-6xl px-4 py-3 space-y-2">
            {nav.map(n => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-xl px-3 py-2 hover:bg-slate-50" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
