"use client";

import Image from "next/image";
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full px-4 border-t border-white/5 bg-[rgba(10,14,20,0.30)] sm:px-8 py-16">
      
      {/* CONTAINER */}
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* LEFT SECTION */}
        <div className="flex flex-col gap-4">
          {/* LOGO */}
          <Image
            src="/logo-2.svg"
            alt="logo"
            className="max-full h-auto "
            width={93}
            height={30}
          />

          {/* DESCRIPTION */}
          <p className="text-white/80 text-sm leading-[160%]">
            End-to-end sourcing, warehousing, and <br />
            fulfillment from our own facilities in China. <br />
            Part of the 9Figures growth ecosystem.
          </p>
        </div>

        {/* FULFILLMENT */}
        <div className="flex flex-col gap-4">
          <h5 className="text-white font-[700] tracking-[1.2px] text-[12px] uppercase">
            Fulfillment
          </h5>

          <ul className="flex flex-col gap-5 text-[#6B7280] text-sm">
            <li>Dropshipping</li>
            <li>China Sourcing</li>
            <li>White Label</li>
            <li>Private Label</li>
            <li>FBA & eBay Prep</li>
            <li>Product Content</li>
          </ul>
        </div>

        {/* GROWTH SERVICES */}
        <div className="flex flex-col gap-4">
          <h5 className="text-white font-semibold text-sm uppercase">
            Growth Services
          </h5>

          <ul className="flex flex-col gap-5 text-[#6B7280] text-sm">
            <li>Media Buying</li>
            <li>Creative Production</li>
            <li>Email Marketing</li>
            <li>Strategy & CMO</li>
            <li>CRO Optimization</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div className="flex flex-col gap-4">
          <h5 className="text-white font-semibold text-sm uppercase">
            Company
          </h5>

          <p className="text-[#6B7280]/60 text-sm ">
            © 2026 9Figures LLC. All rights reserved.
          </p>

          <p className="text-[#6B7280]/60 text-sm">
            The Kinetic Monolith.
          </p>

          <p className="text-[#6B7280]/60 text-sm">
            China · Dubai · Hong Kong · Lahore
          </p>
        </div>

      </div>
    </footer>
  );
}