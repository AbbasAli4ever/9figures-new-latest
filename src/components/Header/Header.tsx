'use client'

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Done for you", href: "#Done-for-you" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Services", href: "#services" },
  { label: "Sales", href: "/sales" },
  {label: "Fullfillment", href: "/fullfillment" },
  // { label: "Creative Portfolio", href: "#" },
];

const adChannels = [
  {
    label: "Google Ads",
    href: "/google-ads",
    icon: "/GoogleAssets/adsense.svg",
  },
  {
    label: "Meta Ads",
    href: "/meta-ads",
    icon: "/MetaAssets/image-326.png",
  },
  {
    label: "TikTok Ads",
    href: "/tiktok-ads",
    icon: "/TiktokAssets/tiktok3d.svg",
  },
];

export const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdsDropdownOpen, setIsAdsDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAdsDropdownOpen(false);
      }
    };

    if (isAdsDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAdsDropdownOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    // Close mobile menu if open
    setIsMenuOpen(false);
    setIsAdsDropdownOpen(false);

    if (href === "#") {
      if (pathname !== "/") {
        router.push("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (href.startsWith("/")) {
      if (pathname !== href) {
        router.push(href);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (href.startsWith("#")) {
      if (pathname !== "/") {
        router.push(`/${href}`);
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 100);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <>
      {/* Header Container */}
      <header className="fixed top-0 left-0 right-0 bg-[#0c112a]/80 backdrop-blur-sm z-[100]">
        <div className="flex w-full max-w-[1240px] mx-auto items-center justify-between px-4 py-6 sm:px-6 md:px-8 lg:px-10 xl:px-4">
          {/* Logo */}
          <a href="/" className="flex-shrink-0 mt-1">
            <img
              className="w-[140px] h-auto sm:w-[120px] md:w-[140px]"
              alt="9 Figures Logo"
              src="/group-4-1-3.png"
            />
          </a>

          {/* Desktop Navigation - Hidden on mobile/tablet */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navigationLinks.map((link, index) =>
              link.href.startsWith("http") ? (
                <a
                  key={index}
                  className="font-normal text-dart-contente0e6fa text-base xl:text-lg hover:text-[#FFDD00] transition-colors duration-200"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  key={index}
                  className="font-normal text-dart-contente0e6fa text-base xl:text-lg cursor-pointer hover:text-[#FFDD00] transition-colors duration-200"
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              )
            )}
            <div
              className="relative"
              ref={dropdownRef}
            >
              <button
                type="button"
                className="font-normal text-dart-contente0e6fa text-base xl:text-lg inline-flex items-center gap-2 cursor-pointer hover:text-[#FFDD00] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFDD00]/60 focus-visible:ring-offset-[6px] focus-visible:ring-offset-[#0c112a]"
                onClick={() => setIsAdsDropdownOpen((prev) => !prev)}
                aria-expanded={isAdsDropdownOpen}
                aria-haspopup="menu"
              >
                Google Ads
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isAdsDropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            <AnimatePresence>
              {isAdsDropdownOpen && (
                <motion.div
                  className="absolute -left-10 mt-4 w-[200px] rounded-xl border border-[#2062ba]/40 bg-gradient-to-b from-[#0f1729]/95 to-[#0c112a]/95 backdrop-blur-xl shadow-[0_20px_40px_-12px_rgba(32,98,186,0.3)] overflow-hidden z-[400]"
                  initial={{ opacity: 0, scale: 0.95, y: -12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -12 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <div className="p-2">
                    {adChannels.map((channel, index) => (
                      <a
                        key={index}
                        href={channel.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#dfe5f9] text-sm font-medium hover:bg-[#2062ba]/20 hover:text-[#FFDD00] transition-all duration-200 group"
                        onClick={(e) => {
                          handleNavClick(e, channel.href);
                          setIsAdsDropdownOpen(false);
                        }}
                      >
                        {channel.icon && (
                          <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-[#1f2a55]/50 group-hover:bg-[#2062ba]/30 transition-colors duration-200">
                            <Image
                              src={channel.icon}
                              alt={`${channel.label} logo`}
                              width={20}
                              height={20}
                              className="w-5 h-5"
                            />
                          </div>
                        )}
                        <span className="flex-1">{channel.label}</span>
                        <svg
                          className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </nav>

          {/* Desktop CTA - Hidden on mobile/tablet */}
          <Button
            variant="outline"
            className="hidden lg:flex h-[42px] xl:h-[46px] px-6 xl:px-8 py-4 xl:py-5 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-[#dfe5f9]/10 hover:border-[#FFDD00] transition-all duration-200"
          >
            <span className="font-semibold text-dart-contente0e6fa text-base xl:text-lg">
              Contact Us
            </span>
          </Button>

          {/* Mobile Hamburger Menu Button */}
          <button
            className="flex lg:hidden text-white text-3xl focus:outline-none hover:text-[#FFDD00] transition-colors duration-200 z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile/Tablet Dropdown Menu - Slide-in from right */}
      <div
        className={`lg:hidden fixed top-0 right-0 w-[75%] sm:w-[60%] md:w-[50%] h-full bg-[#0c112a] shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-start gap-6 p-8 mt-20">
          {navigationLinks.map((link, index) =>
            link.href.startsWith("http") ? (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dart-contente0e6fa text-lg sm:text-xl font-medium hover:text-[#FFDD00] transition-colors duration-200 w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={index}
                href={link.href}
                className="text-dart-contente0e6fa text-lg sm:text-xl font-medium cursor-pointer hover:text-[#FFDD00] transition-colors duration-200 w-full"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            )
          )}
          <div className="w-full border-t border-[#2062ba]/30 pt-6 mt-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-gradient-to-b from-[#FFDD00] to-[#2062ba] rounded-full"></div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFDD00]">
                Ad Channels
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {adChannels.map((channel, index) => (
                <a
                  key={index}
                  href={channel.href}
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#1f2a55]/30 to-transparent hover:from-[#2062ba]/30 hover:to-[#2062ba]/10 border border-[#2062ba]/20 hover:border-[#FFDD00]/60 text-dart-contente0e6fa text-base sm:text-lg font-medium cursor-pointer hover:text-[#FFDD00] transition-all duration-200"
                  onClick={(e) => {
                    handleNavClick(e, channel.href);
                    setIsMenuOpen(false);
                  }}
                >
                  {channel.icon && (
                    <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-[#0c112a]/80 group-hover:bg-[#2062ba]/20 ">
                      <Image
                        src={channel.icon}
                        alt={`${channel.label} logo`}
                        width={24}
                        height={24}
                        className="w-6 h-6"
                      />
                    </div>
                  )}
                  <span className="flex-1">{channel.label}</span>
                  <svg
                    className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Contact Button */}
          <Button
            variant="outline"
            className="mt-6 h-[46px] sm:h-[50px] px-6 py-4 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-[#dfe5f9]/10 hover:border-[#FFDD00] transition-all duration-200 w-full"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="font-semibold text-dart-contente0e6fa text-base sm:text-lg">
              Contact Us
            </span>
          </Button>
        </nav>
      </div>

      {/* Overlay - Darkens background when mobile menu is open */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-30 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};
