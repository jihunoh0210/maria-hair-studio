"use client";

import { useState } from "react";
import Logo from "./Logo";

const BOOKING_URL = "https://maria-hair-studio.square.site/s/appointments";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <Logo size="md" />
            <span
              className="text-lg sm:text-xl font-semibold text-neutral-900 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Maria Hair Studio
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              Services
            </a>
            <a
              href="#gallery"
              className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              Gallery
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              About
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              Contact
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-rose-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-100 py-4">
            <nav className="flex flex-col gap-3">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-rose-500 py-2"
              >
                Services
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-rose-500 py-2"
              >
                Gallery
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-rose-500 py-2"
              >
                About
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-rose-500 py-2"
              >
                Reviews
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-neutral-600 hover:text-rose-500 py-2"
              >
                Contact
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-rose-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold text-center hover:bg-rose-600 transition-colors mt-2"
              >
                Book Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
