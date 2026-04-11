"use client";

import { Zap, TrendingUp, Shield, Clock } from "lucide-react";
import Image from "next/image";

const changes = [
  {
    description: (
      <>
        'The "invisible ceiling" at{" "}
        <span className="text-[#EC4248]">$50K/mo disappears</span> —because your
        fulfillment scales in lockstep with your ads, not 3 days behind them.',
      </>
    ),
  },
  {
    description: (
      <>
        "How one client went from $45K/mo to $250K/mo while lowering nCAC by{" "}
        <span className="font-[700]">60–70%</span> — because branded packaging
        finally matched ad positioning."
      </>
    ),
  },
  {
    description: (
      <>
        "Chinese New Year stops being a crisis—we pre-stage 3 weeks of inventory
        before the holiday even starts. We've done this every year since 2013."
      </>
    ),
  },
  {
    description: (
      <>
        "Why <span className="text-[#EC4248]">$14M+ revenue</span> entrepreneur
        Faruk stopped losing sleep at 3,000 orders/day—and exactly how the
        Unified Pipeline made it possible."
      </>
    ),
  },
  {
    description: (
      <>
        "The branded unboxing experience that turns one-time buyers into repeat
        customers—custom boxes, inserts, and thank-you cards your customers
        actually post on social media."
      </>
    ),
  },
  {
    description: (
      <>
        "Discreet tracking that never shows China origin—the single biggest
        reason our clients' chargeback rates drop{" "}
        <span className="text-[#EC4248]">30–40%</span> within the first 60
        days of switching
      </>
    ),
  },
  {
    description: (
      <>
        "How we negotiate <span className="text-[#EC4248]">15–30%</span> lower
        COGS than what you're currently paying—because we buy in volume across
        6,000+ active clients  and pass the leverage directly to you"
      </>
    ),
  },
  {
    description: (
      <>
        <span className="text-[#EC4248]">
          One Slack channel. One partner. Zero vendor management
        </span>
        —ads, creatives, email, sourcing, QC, packing, and shipping all under
        one roof all one team, all one invoice.."
      </>
    ),
  },
];

const WhatChangesSection = () => {
  return (
    <section className="max-[540px]:pb-0 py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute max-[54px]:block hidden inset-0 bg-gradient-to-b from-transparent via-[#EC4248]/5 to-transparent pointer-events-none" />

      <div className="max-w-[1200px] mx-auto xl:px-0 lg:px-4 sm:px-6 md:px-8 px-4 relative">
        {/* Heading */}
        <div className="mb-12 text-left">
         <h2 className="text-[32px] pb-4 sm:text-4xl md:text-[44px] font-bold tracking-[-1px] md:tracking-[-2px] leading-[120%] md:leading-[115%] bg-[linear-gradient(91.67deg,#EC4248_2.74%,#FFFFFF_39.01%)] bg-clip-text text-transparent">
  When you plug into The Unified Pipeline,
  <br />
  here's what changes:
</h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4">
          {changes.map((item, i) => (
            <div
              key={i}
              className="p-5 relative overflow-hidden sm:p-6 rounded-xl bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)] border-[0.8px] border-[#31415880] backdrop-blur-[124px] flex hover:bg-black/30 transition-all duration-300"
            >
              <Image
                src="/list-gradient.svg"
                alt="List Gradient"
                className="max-w-full h-auto absolute right-0 bottom-0"
                width={450}
                height={200}
              />
              {/* Icon */}
              <div className="pe-3 mt-2">
                {/* <item.icon className="w-5 h-5 text-[#EC4248]" /> */}
                <Image
                  src="/star-icon.svg"
                  alt="Star Icon"
                  width={24}
                  height={24}
                />
              </div>

              {/* Text */}
              <p className="text-white font-[400] text-[16px] font-satoshi sm:text-[15px] leading-[1.6]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatChangesSection;
