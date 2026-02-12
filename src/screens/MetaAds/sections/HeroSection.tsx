"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import { ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: "/MetaAssets/icon-1.svg",
    text: "24/7 Priority Support",
    leftPosition: "left-[149px]",
  },
  {
    icon: "/MetaAssets/icon-27.svg",
    text: "No Spend Limits",
    leftPosition: "left-[430px]",
  },
  {
    icon: "/MetaAssets/icon-28.svg",
    text: "99.9% Uptime Guarantee",
    leftPosition: "left-[613px]",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-screen md:h-[1024px] bg-[#0c112a] overflow-hidden">
      <div className="relative max-w-[1240px] w-full mx-auto">
        <div className="absolute top-[776px] left-[-254px] w-[1948px] h-[516px] bg-[#3036fd] rounded-[974px/258px] blur-[337px] hidden md:block" />
        <div className="absolute top-[746px] left-[58px] w-[1324px] h-[546px] bg-[#4c99ff] rounded-[662px/273px] blur-[115px] opacity-60 hidden md:block" />
        <div className="absolute top-[847px] left-[203px] w-[1034px] h-[374px] bg-[#ffffff] rounded-[517px/187px] blur-[185px] opacity-[0.78] hidden md:block" />
        <div className="absolute top-[969px] left-[203px] w-[1034px] h-[242px] bg-[#9faff3] rounded-[517px/121px] blur-[185px] opacity-[0.78] hidden md:block" />

        {/* Mobile gradient effects */}
        <div className="md:hidden absolute top-[600px] -translate-x-1/2 left-1/2 w-[357.76px] h-[541.84px] rounded-[541.84px] bg-[#4C9AFF] opacity-60 blur-[31px]" />
        <div className="md:hidden absolute top-[600px] -translate-x-1/2 left-1/2 w-[528.32px] h-[511.68px] rounded-[528.32px] bg-[#3037FD] blur-[91px]" />
        <div className="md:hidden absolute top-[700px] -translate-x-1/2 left-1/2 w-[280.8px] h-[372.32px] rounded-[372.32px] bg-white opacity-[0.78] blur-[50px]" />
      </div>

      <div className="flex flex-col w-full px-6 md:px-0 md:w-[1170px] items-center justify-center gap-6 max-sm:gap-4 md:gap-8 pt-36 md:pt-0 md:absolute md:top-[calc(50.00%_-_318px)] md:left-[calc(50.00%_-_585px)]">
        <div className="flex flex-col items-center justify-center gap-4 md:gap-6 relative self-stretch w-full flex-[0_0_auto]">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Badge className="inline-flex items-start gap-2 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 relative flex-[0_0_auto] bg-[#ffffff0d] rounded-[5555px] border border-solid border-[#609fdb] hover:bg-[#ffffff0d]">
              <Image
                alt="Icon"
                src="/MetaAssets/icon-23.svg"
                width={20}
                height={20}
                className="w-5 h-5 md:w-6 md:h-6 relative"
              />
              <span className="relative w-fit mt-[-1.00px] [font-family:'Outfit',Helvetica] font-normal text-[#609fdb] text-sm md:text-base tracking-[0] leading-5 md:leading-6 whitespace-nowrap">
                Official Meta Business Partner
              </span>
            </Badge>
          </motion.div>

          <motion.div
            className="relative self-stretch w-full md:h-[304px] md:mr-[-2.00px]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h1 className="w-full md:absolute md:top-0 md:left-0 md:w-[1170px] [font-family:'Satoshi_Variable-Bold',Helvetica] font-normal text-transparent text-[36px] md:text-[76px] text-center tracking-[-1px] md:tracking-[-2.28px] leading-[42px] md:leading-[76px]">
              <motion.span
                className="font-bold text-[#dfe5f9] tracking-[-0.8px] md:tracking-[-1.73px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                Scale Your
                <motion.span
                  className="md:hidden px-2 [font-family:'Playfair_Display',Helvetica] sm:mr-10 font-semibold italic text-[#ffdd00] text-[36px] md:text-[66px] tracking-[-0.6px] md:tracking-[-1.31px] leading-[110%]"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  Meta
                </motion.span>
                <br />
              </motion.span>

              <motion.span
                className=" md:hidden [font-family:'Playfair_Display',Helvetica] sm:mr-10 font-semibold italic text-[#ffdd00] text-[36px] md:text-[66px] tracking-[-0.6px] md:tracking-[-1.31px] leading-[110%]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                Ads
                <Image
                  className="inline-flex px-2 md:hidden max-sm:h-10 max-sm:w-14  "
                  alt="Image"
                  src="/image-326.png"
                  width={75}
                  height={72}
                />
              </motion.span>

              <motion.span
                className=" max-sm:hidden [font-family:'Playfair_Display',Helvetica] sm:mr-10 font-semibold italic text-[#ffdd00] text-[32px] md:text-[66px] tracking-[-0.6px] md:tracking-[-1.31px] leading-[110%]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                Meta Ads
              </motion.span>

              <motion.span
                className="font-bold text-[#dfe5f9] text-[36px] md:text-[76px] sm:ml-10 tracking-[-0.8px] md:tracking-[-1.73px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                Without the
                <br />
              </motion.span>

              <motion.span
                className="font-bold text-[#ffdd00] tracking-[-1px] md:tracking-[-2.28px] leading-[0.1px]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                Account Disabled
                <br />
              </motion.span>

              <motion.span
                className="font-bold text-[#dfe5f9] tracking-[-0.8px] md:tracking-[-1.73px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.3 }}
              >
                Nightmare
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            className="relative w-full md:w-[798px] px-4 md:px-0 [font-family:'Satoshi-Regular',Helvetica] font-normal text-dart-contente0e6fa text-base md:text-xl text-center tracking-[-0.10px] md:tracking-[-0.20px] leading-[26px] md:leading-[33px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            Get high-limit Meta Agency Ad Accounts with 24/7 priority support
            and $0 spend fees. Launch in under 24 hours.
          </motion.p>
        </div>

        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 relative flex-[0_0_auto] w-full md:w-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.7 }}
        >
          <Button className="group relative w-full md:w-[223px] h-[50px] bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 rounded-lg shadow-[4px_4px_0px_#FFFFFF] hover:shadow-none transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-black text-base md:text-lg tracking-[-0.90px] transition-transform duration-300 group-hover:-translate-y-full">
              Get Started Now
              <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
            </span>
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-black text-base md:text-lg tracking-[-0.90px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              Scale Up Call
              <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </Button>

          <Button
            variant="outline"
            className="flex max-sm:hidden w-full md:w-[193px] h-[50px] items-center justify-center relative bg-[#ffdd000d] rounded-lg border border-solid border-[#ffffff] shadow-[4px_4px_0px_#ffffff] hover:bg-[#ffdd001a]"
          >
            <span className="relative w-fit [font-family:'Figtree',Helvetica] font-medium text-[#ffffff] text-base md:text-lg tracking-[-0.90px] leading-[normal]">
              View Pricing
            </span>
          </Button>
        </motion.div>

        <motion.div
          className="relative w-full md:w-[976px] px-4 md:px-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.9 }}
        >
          {/* Mobile features - stacked vertically */}
          <div className="flex flex-col md:hidden items-center gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 2 + index * 0.1 }}
              >
                <Image
                  className="relative"
                  alt="Icon"
                  src={feature.icon}
                  width={20}
                  height={20}
                />
                <span className="[font-family:'Outfit',Helvetica] font-normal text-dart-contente0e6fa text-sm whitespace-nowrap">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Desktop features - absolute positioned */}
          <div className="hidden md:block relative h-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`flex h-6 items-center gap-2 absolute top-0 ${feature.leftPosition}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 2 + index * 0.1 }}
              >
                <Image
                  className="relative"
                  alt="Icon"
                  src={feature.icon}
                  width={24}
                  height={24}
                />

                <div className="relative flex-1 h-6">
                  <span className="absolute -top-0.5 [font-family:'Outfit',Helvetica] font-normal text-dart-contente0e6fa text-base tracking-[0] leading-6 whitespace-nowrap">
                    {feature.text}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <Image
          className=" md:block hidden  absolute md:top-[146px] md:left-[482px]"
          alt="Image"
          src="/MetaAssets/image-326.png"
          width={75}
          height={72}
        />
      </div>
    </section>
  );
};
