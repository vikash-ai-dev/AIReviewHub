
"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "AI Tools", href: "/tools" },
    { name: "Categories", href: "/categories" },
    { name: "Guides", href: "/guides" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full navbar-glass border-b border-white/10 bg-[#0B0B0F]/85 px-6 py-4 backdrop-blur-xl md:px-10 lg:px-20">

      {/* Brand */}
      <div className="flex items-center justify-between">
        <Link href="/">
          <img
            src="/logo-primary.svg"
            alt="AIReviewHub"
            width={180}
            height={40}
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="rounded-lg p-2 text-zinc-300 transition hover:bg-white/10 hover:text-violet-400 sm:hidden"
        >
          {isMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

        {/* Navigation */}
        <ul
          className={`${isMenuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-full z-50 flex-col gap-3 border-b border-white/10 bg-[#0B0B0F]/95 px-6 py-5 backdrop-blur-xl sm:static sm:flex sm:flex-row sm:items-center sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`nav-link-glass font-semibold ${pathname === link.href ||
                    pathname.startsWith(`${link.href}/`)
                    ? "nav-link-active"
                    : ""
                  }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
