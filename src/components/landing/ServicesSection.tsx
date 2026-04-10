"use client";
import Image from "next/image";
import React from "react";

const services = [
  {
    title: "Dropshipping",
    desc: "Automated order processing plugged into your store. We source, pack, and ship every order — you just drive traffic.",
    icon: "/icon-1.svg",
  },
  {
    title: "China Sourcing",
    desc: "Tap into our network of vetted manufacturers. We negotiate pricing, manage QC, and guarantee product quality at volume.",
    icon: "/icon-2.svg",
  },
  {
    title: "White Label Shipping",
    desc: "Zero China origin visible. Tracking shows neutral routing. Your brand perception stays premium on every shipment.",
    icon: "/icon-3.svg",
  },
  {
    title: "Private Label",
    desc: "Build your own brand from product to packaging. Custom labels, inserts, boxes, and product development — handled.",
    icon: "/icon-4.svg",
  },
  {
    title: "FBA & eBay Prep",
    desc: "Full Amazon FBA prep — labeling, poly-bagging, bundling, and direct warehouse shipping. eBay too.",
    icon: "/icon-5.svg",
  },
  {
    title: "Product Content",
    desc: "Studio-grade photography and video for your listings, ads, and social. Shot at our in-house production studio.",
    icon: "/icon-6.svg",
  },
];

const ServiceCard = ({ item }: { item: (typeof services)[0] }) => (
  <div className="relative w-full h-[200px] sm:h-[208px]">
    {/* Card */}
    <div className="absolute inset-0 p-5 sm:p-6 flex flex-col gap-5 sm:gap-6 items-end bg-[rgba(0, 0, 0, 0.20)] border border-[#ec424833] rounded-[20px] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-[90px] sm:w-[103px] h-[90px] sm:h-[103px] bg-[#EC4248] opacity-80 rounded-full blur-[45px]" />

      {/* Title */}
      <div className="w-full">
        <h3 className="text-[#E0E6FA] font-bold text-[18px] sm:text-[24px] leading-[24px] sm:leading-[28px] tracking-[-0.5px] sm:tracking-[-1px]">
          {item.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-[#D9D9D9] text-[12px] sm:text-[14px] leading-[20px] sm:leading-[22.75px]">
        {item.desc}
      </p>

      {/* Icon */}
      <div className="absolute top-5 sm:top-6 right-5 sm:right-6 w-6 h-6 sm:w-8 sm:h-8">
        <Image
          src={item.icon}
          width={32}
          height={32}
          className="w-full h-full object-contain"
          alt="icon"
        />
      </div>
    </div>
  </div>
);

export default function ServicesSection() {
  return (
    <section className="relative w-full py-[50px] sm:py-[70px] px-4 sm:px-[40px] lg:px-[120px]">
      <div
        className="absolute 
left-1/2 -translate-x-1/2 
bottom-30 sm:bottom-[10px] lg:bottom-[1px] 
w-[90%] sm:w-[700px] xl:w-[1000px] 
h-[120px] sm:h-[200px] xl:h-[289px] 
rounded-full 
bg-[rgba(236,66,72,0.40)] blur-[80px] sm:blur-[100px] lg:blur-[123px]"
      ></div>
      <div className="max-w-[1200px] mx-auto flex flex-col gap-[40px] sm:gap-[50px]">
        {/* Header */}
        <div className="flex flex-col gap-4">
          {/* Badge */}
          <div className="w-fit px-4 py-1 rounded-full border border-[#EC42484D] bg-[#EC42481A] backdrop-blur-[2.5px]">
            <span className="text-[#EC4248] text-sm font-medium uppercase font-satoshi">
              SERVICES
            </span>
          </div>

          {/* Title */}
          <h2 className="font-black font-satoshi text-[28px] sm:text-[44px] leading-[120%] tracking-[-0.02em] bg-[linear-gradient(91deg,#EC4248_0%,#FFFFFF_100%)] bg-clip-text text-transparent pb-[2px] max-w-[806px]">
            Everything under one roof.
          </h2>
        </div>

        {/* Cards */}
        <div className="relative">
          {/* Center Glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
    
    w-[180%] sm:w-[140%] md:w-[120%] lg:w-[1100px] hidden
    h-[200px] sm:h-[240px] md:h-[260px] lg:h-[289px]
    
    bg-[#EC4248]/30 rounded-full 
    blur-[80px] sm:blur-[100px] md:blur-[110px] lg:blur-[123px]"
          />

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {services.map((item, index) => (
              <ServiceCard key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
