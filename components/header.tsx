"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type NavItem = {
  title: string;
  href?: string;
  dropdown?: { title: string; href: string }[];
};

const NAV: NavItem[] = [
  { title: "Home", href: "/" },
  {
    title: "Gown",
    dropdown: [
      { title: "All Collections", href: "/gown/collection" },
      { title: "Rental Collection", href: "/gown/rental-collection" },
      { title: "Add-Ons", href: "/gown/add-ons" },
    ],
  },
  {
    title: "Made to Own",
    dropdown: [
      { title: "To Own Collections", href: "/made-to-own/collections" },
      { title: "Custom Creations", href: "/made-to-own/custom" },
    ],
  },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Book Now", href: "/book" },
  { title: "Community", href: "/community" },
  {
    title: "FAQs & Guides",
    dropdown: [
      { title: "FAQs", href: "/faqs" },
      { title: "Rental Terms", href: "/rental-terms" },
      { title: "Made To Own Terms", href: "/made-to-own-terms" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Close mobile sidebar on Escape or outside click
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (!mobileOpen) return;
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [mobileOpen]);

  // Close any open desktop dropdown when clicking outside the navigation
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (!openDropdown) return;
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [openDropdown]);

  return (
    <header className="w-full bg-transparent shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-semibold">
              Mystical Wardrobes
            </Link>
          </div>

          {/* Desktop nav */}
          <nav ref={navRef} className="hidden md:flex items-center space-x-6">
            {NAV.map((item) => (
              <div key={item.title} className="relative">
                {item.dropdown ? (
                  <button
                    onClick={() =>
                      setOpenDropdown((v) => (v === item.title ? null : item.title))
                    }
                    aria-expanded={openDropdown === item.title}
                    className="flex flex-row w-fit items-center justify-center gap-2 text-sm font-medium underline-from-right whitespace-nowrap"
                  >
                    {item.title}
                    <svg
                      className={`w-3 h-3 align-middle transition-transform ${openDropdown === item.title ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                ) : (
                  <Link href={item.href ?? "#"} className="text-sm font-medium underline-from-right">
                    {item.title}
                  </Link>
                )}

                {item.dropdown && openDropdown === item.title && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border rounded shadow-lg z-20">
                    {item.dropdown.map((d) => (
                      <Link
                        key={d.title}
                        href={d.href}
                        className="block px-4 py-2 text-sm w-full hover:bg-gray-100 underline-from-right"
                      >
                        {d.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay + drawer */}
      <div
        className={`fixed inset-0 z-30 transition-opacity ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          ref={sidebarRef}
          className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl transform transition-transform z-40 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-4 py-4 border-b">
            <Link href="/" className="text-lg font-semibold">
              Mystical Wardrobes
            </Link>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="px-4 py-6 space-y-2">
            {NAV.map((item) => (
              <div key={item.title}>
                {item.dropdown ? (
                  <details className="group" open={false}>
                    <summary className="flex items-center justify-between list-none cursor-pointer py-2">
                      <span className="font-medium">{item.title}</span>
                      <span className="ml-4">▾</span>
                    </summary>
                    <div className="mt-2 pl-4 flex flex-col">
                      {item.dropdown.map((d) => (
                        <Link key={d.title} href={d.href} className="py-2 text-sm">
                          {d.title}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link href={item.href ?? "#"} className="block py-2 font-medium underline-from-right">
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </aside>
      </div>
    </header>
  );
}
