"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getLinkClassName = (href) => {
    return pathname === href
      ? "border-b-[1px] border-accent text-accent p-[.6rem]"
      : "text-secondary/40 hover:text-secondary/60 transition-colors p-[.6rem]";
  };

  const getMobileLinkClassName = (href) => {
    return pathname === href
      ? "block py-3 px-4 text-accent border-l-2 border-accent bg-accent/10"
      : "block py-3 px-4 text-secondary/70 hover:text-accent hover:bg-accent/5 transition-all duration-200";
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="text-secondary p-4 w-full py-4 sm:py-6 px-4 sm:px-8 md:px-12 lg:px-24 flex justify-between items-center font-family-satoshi font-medium weight-500 relative">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Image
          src="/logo.png"
          alt="Logo"
          width={80}
          height={80}
          className="sm:w-[100px] sm:h-[100px]"
        />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex justify-between items-center space-x-[7.3rem]">
        <div>
          <ul className="flex space-x-[3rem]">
            <li className={getLinkClassName("/")}>
              <Link href="/">Home</Link>
            </li>
            <li className={getLinkClassName("/web3")}>
              <Link href="/web3">Web3</Link>
            </li>
            <li className={getLinkClassName("/mobile")}>
              <Link href="/mobile">Mobile</Link>
            </li>
            <li className={getLinkClassName("/testimonial")}>
              <Link href="/testimonial">Testimonial</Link>
            </li>
            <li className={getLinkClassName("/about")}>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Desktop CTA Button */}
      <div className="hidden lg:block px-[.6rem] py-4 border-[.5px] border-accent rounded-[.9rem] w-fit h-fit hover:bg-accent/60 transition-colors">
        <Link href="/contact" className="flex space-x-[.6rem] items-center">
          <span>Get in Touch</span>
          <ArrowRight size={20} />
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="lg:hidden p-2 rounded-md hover:bg-accent/10 transition-colors"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? (
          <X size={24} className="text-secondary" />
        ) : (
          <Menu size={24} className="text-secondary" />
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={closeMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-primary shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center p-4 border-b border-accent/20">
          <Image src="/logo.png" alt="Logo" width={60} height={60} />
          <button
            onClick={closeMenu}
            className="p-2 rounded-md hover:bg-accent/10 transition-colors"
            aria-label="Close menu"
          >
            <X size={24} className="text-secondary" />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <div className="py-4">
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                className={getMobileLinkClassName("/")}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/web3"
                className={getMobileLinkClassName("/web3")}
                onClick={closeMenu}
              >
                Web3
              </Link>
            </li>
            <li>
              <Link
                href="/mobile"
                className={getMobileLinkClassName("/mobile")}
                onClick={closeMenu}
              >
                Mobile
              </Link>
            </li>
            <li>
              <Link
                href="/testimonial"
                className={getMobileLinkClassName("/testimonial")}
                onClick={closeMenu}
              >
                Testimonial
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={getMobileLinkClassName("/about")}
                onClick={closeMenu}
              >
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile CTA Button */}
        <div className="absolute bottom-8 left-4 right-4">
          <Link
            href="/contact"
            className="flex items-center justify-center space-x-2 w-full px-4 py-4 border border-accent rounded-[.9rem] bg-accent text-primary hover:bg-accent/80 transition-colors font-medium"
            onClick={closeMenu}
          >
            <span>Get in Touch</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
