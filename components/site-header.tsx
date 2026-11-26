'use client'

import Link from 'next/link'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background">
      <div className="container-wide flex h-20 items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            className="text-xs uppercase tracking-widest hover:text-accent"
            href="/shop"
          >
            Shop
          </Link>
          <Link
            className="text-xs uppercase tracking-widest hover:text-accent"
            href="/about"
          >
            Our story
          </Link>
          <Link
            className="text-xs uppercase tracking-widest hover:text-accent"
            href="/services"
          >
            services
          </Link>
        </nav>

        {/* Logo */}
        <Link href="/" className="display text-3xl font-semibold tracking-tight">
          Men of Value
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <button
            aria-label="Search"
            className="hidden md:block"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>
          <Link href="/cart" aria-label="Shopping bag">
            <ShoppingBag size={19} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="border-t border-border px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-widest"
            >
              Shop
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-widest"
            >
              Our story
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-widest"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}