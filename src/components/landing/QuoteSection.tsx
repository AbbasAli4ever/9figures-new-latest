"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";

const includes = [
  {
    title: "Full product sourcing analysis",
    description:
      "— vetted suppliers with the best price-to-quality ratio for your specific products and volumes",
  },
  {
    title: "All-inclusive cost-per-unit breakdown",
    description:
      "— product + QC + branded packaging + express shipping. One number, no surprises, no negotiation games.",
  },
  {
    title: "Custom branded packaging mockup",
    description:
      "— we'll show you exactly what your unboxing experience looks like before you commit a single dollar",
  },
  {
    title: "Shipping timeline estimate",
    description:
      "— broken down by destination country and shipping method, with a live tracking sample so you see the experience your customer gets",
  },
  {
    title: "Dedicated account manager assigned",
    description:
      "— a real human on Slack or WhatsApp who'll walk you through every detail and answer every question",
  },
  {
    title: "Optional: Free growth audit",
    description:
      "— if you want us to review your ads, creatives, and funnels alongside your fulfillment, we'll include a complimentary performance snapshot with specific recommendations",
  },
];

const QuoteSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
       <Image src={"/footer-left-gradient.svg"} alt="gradient-image" width={473} height={841} className="max-w-full h-auto absolute left-[-410px] top-[-438px]"/>
        {/* <div
        className="pointer-events-none absolute 
        left-0 -translate-x-1/2 
        top-[-250px] sm:top-[-350px] lg:top-[-438px] 
        w-[260px] sm:w-[360px] lg:w-[473px] 
        h-[500px] sm:h-[700px] lg:h-[841px] 
        rounded-full opacity-[0.21] 
        bg-[#EC4248]/40 
        blur-[80px] sm:blur-[100px] lg:blur-[123px]"
      />

    
      <div
        className="pointer-events-none absolute 
        right-0 translate-x-1/2 
        top-[-120px] sm:top-[-150px] lg:top-[-166px] 
        w-[260px] sm:w-[320px] lg:w-[384px] 
        h-[480px] sm:h-[600px] lg:h-[699px] 
        rounded-full opacity-[0.21] 
        bg-[#EC4248]/40 
        blur-[80px] sm:blur-[100px] lg:blur-[123px]"
      /> */}
      <div className="absolute inset-0" />

      <div className="mx-auto max-w-[884px] relative">
        {/* 🔹 Heading */}
        <div className="text-center">
          <h2 className="text-[32px] sm:text-4xl md:text-[44px] font-[900] leading-[110%] font-satoshi leading-[1.3] md:leading-[1.25] py-[2px] bg-[linear-gradient(91.8deg,#EC4248_21.17%,#FFFFFF_71.2%)] bg-clip-text text-transparent">
            Here's what happens
            <span className="block font-satoshi">
              when you request your free quote:
            </span>
          </h2>
          <p className="font-[400] text-[16px] text-[#ADADAD] font-satoshi leading-[160%] mt-[16px]">
            Within 24 hours of submitting your products, our team reviews your
            catalog, sources the best suppliers, runs initial QC research, and
            delivers an all-inclusive cost-per-unit quote — product, packing,
            branding, and shipping bundled into one transparent number. No
            hidden fees. No "activation charges." No multi-month contracts.
          </p>
          <p className="font-[900] text-[24px]  text-[#07B536] font-satoshi leading-[160%] mt-[16px]">
            Your free quote includes:
          </p>
        </div>
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 max-w-[1200px] mt-[50px] mx-auto px-4">
        {includes.map((item, i) => (
          <div
            key={i}
            className="p-5 relative overflow-hidden sm:p-6 rounded-xl bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)] border-[0.8px] border-[#31415880] backdrop-blur-[124px] flex gap-4 hover:bg-black/30 transition-all duration-300"
          >
            <Image
              src="/green-gradient.svg"
              alt="List Gradient"
              className="max-w-full h-auto absolute right-0 bottom-0"
              width={450}
              height={200}
            />
            {/* Icon */}
            <div className="w-6 h-6 flex items-center justify-center shrink-0 mt-1 me-3">
              <Image
                src="/check-circle-1.svg"
                alt="check"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>

            {/* Text */}
            <div>
              <p className="text-white font-[700] text-[14px] font-satoshi sm:text-[14px] leading-[1.6]">
                {item.title}
              </p>
              <p className="text-white font-[400] mt-[8px] text-[14px] font-satoshi text-[#B8BABD] sm:text-[14px] leading-[1.6]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuoteSection;
