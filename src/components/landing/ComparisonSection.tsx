"use client";

import React from "react";

const rows = [
  {
    feature: "Own warehouses in China",
    typical: "Sometimes",
    advantage: "✓ 30K+ sqm",
  },
  {
    feature: "Discreet origin tracking",
    typical: "Rarely",
    advantage: "✓ Always",
  },
  {
    feature: "Same-day fulfillment",
    typical: "1–3 days",
    advantage: "✓ Same day",
  },
  {
    feature: "Custom branded packaging",
    typical: "Extra cost",
    advantage: "✓ Included",
  },
  {
    feature: "Paid media & creative team",
    typical: "✕ No",
    advantage: "✓ In-house",
  },
  {
    feature: "Email & CRO optimization",
    typical: "✕ No",
    advantage: "✓ In-house",
  },
  {
    feature: "Dedicated growth CMO",
    typical: "✕ No",
    advantage: "✓ Assigned",
  },
  {
    feature: "CNY / holiday continuity",
    typical: "Shutdowns",
    advantage: "✓ Non-stop",
  },
];

export default function ComparisonTable() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8  py-[50px] sm:py-[70px] flex flex-col items-center gap-[50px] relative">
      
      {/* Header */}
      <div className="flex flex-col items-center gap-4 text-center">
        
        {/* Badge */}
        <div className="px-4 py-1 rounded-full border border-[#EC42484D] bg-[#EC42481A] backdrop-blur-[2.5px]">
          <span className="text-[#EC4248] text-sm font-medium uppercase font-satoshi">
            The 9Figures Advantage
          </span>
        </div>

        {/* Title */}
        <h2 className="text-[32px] sm:text-[44px] font-satoshi font-black leading-[110%] tracking-[-0.02em] bg-[linear-gradient(90deg,#EC4248_0%,#FFFFFF_100%)] bg-clip-text text-transparent">
          How we stack up.
        </h2>

        {/* Description */}
        <p className="text-[#E3BEBB] text-sm sm:text-base max-w-[672px] leading-[160%] font-satoshi">
          Most fulfillment companies are just warehouses with a website. We built
          a growth infrastructure company that happens to own the warehouses.
        </p>
      </div>

      {/* Table Container */}
      <div className="w-full relative rounded-[16px] border border-white/5 overflow-hidden backdrop-blur-[10px]">
  
  {/* Glow */}
  <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[200px] w-[120%] sm:w-[1129px] h-[150px] sm:h-[350px] bg-[#EC4248]/15 rounded-full blur-[123px]" />

  {/* Scroll Wrapper */}
  <div className="w-full overflow-x-auto">
    
    {/* Table Content */}
    <div className="min-w-[700px]">
      
      {/* Header Row */}
      <div className="grid grid-cols-3 border-b border-white/10">
        <div className="px-4 sm:px-8 py-4 sm:py-6 text-[#6B7280] text-[12px] font-[700] uppercase tracking-[1.2px]">
          Features
        </div>
        <div className="px-4 sm:px-8 py-4 sm:py-6 text-[#6B7280] text-[12px] font-[700] uppercase tracking-[1.2px]">
          Typical 3PL
        </div>
        <div className="px-4 sm:px-8 py-4 sm:py-6 text-[#07B536] bg-[#07B535]/[0.16] text-[12px] font-[700] uppercase tracking-[1.2px]">
          9Figures
        </div>
      </div>

      {/* Rows */}
      <div className="flex flex-col">
        {rows.map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-3 border-b border-white/5 last:border-none"
          >
            <div className="px-4 sm:px-8 py-4 sm:py-6 text-[#DFE2EB] text-[14px] font-satoshi">
              {row.feature}
            </div>

            <div className="px-4 sm:px-8 py-4 sm:py-6 text-[#9CA3AF] text-[14px] font-satoshi">
              {row.typical}
            </div>

            <div className="px-4 sm:px-8 py-4 sm:py-6 bg-[#07B535]/[0.07] text-[#07B536] text-[14px] font-satoshi font-[700]">
              {row.advantage}
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
</div>
    </section>
  );
}