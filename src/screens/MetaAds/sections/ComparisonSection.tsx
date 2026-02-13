"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const nineScaleFeatures = [
  "Daily Spend Limit Unlimited",
  "Risk of Random Ban Extremely Low",
  "Support Speed < 15 Minutes",
  "Feedback Loop Direct Meta Reps",
  "Account Quality Premium Whitelisted",
  "Spend Fees $0",
];

const traditionalFeatures = [
  {
    title: "Daily Spend Limit Restricted ($50-$250)",
    logo: "/MetaAssets/ad1.svg",
  },
  { title: "Risk of Random Ban Very High", logo: "/MetaAssets/ad2.svg" },
  { title: "Support Speed 3-5 Days (Email)", logo: "/MetaAssets/ad3.svg" },
  { title: "Feedback Loop Automated Bots", logo: "/MetaAssets/ad4.svg" },
  { title: "Account Quality Standard", logo: "/MetaAssets/ad5.svg" },
  { title: "Spend Fees Variable", logo: "/MetaAssets/ad6.svg" },
];

export const ComparisonSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-8 py-16 md:py-[150px] flex flex-col gap-8 md:gap-12 relative">
      {/* Header */}
      <motion.div
        className="flex flex-col gap-3 md:gap-4 items-center text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="text-[#C5C8DA] text-center text-[24px] md:text-[44px] font-bold leading-[110%] [font-family:'Outfit',Helvetica]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          The Difference between
        </motion.span>
        <motion.div
          className="flex flex-wrap items-center justify-center gap-1 md:gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span className="text-[28px] md:text-[66px] font-bold leading-[110%] [font-family:'Outfit',Helvetica] bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent">
            9Figures
          </span>
          <span className="text-[#FFDD00] text-[28px] md:text-[66px] font-semibold italic leading-[110%] [font-family:'Playfair_Display',serif]">
            VS
          </span>
          <span className="text-[28px] md:text-[66px] font-bold leading-[110%] [font-family:'Outfit',Helvetica] bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent">
            Traditional
          </span>
        </motion.div>
        <motion.span
          className="text-[28px] md:text-[66px] font-bold leading-[110%] [font-family:'Outfit',Helvetica] bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Ad Accounts
        </motion.span>
        <motion.p
          className="w-[90%] md:w-[682px] text-center text-[#FFFFFF99] text-lg md:text-[20px] font-normal leading-[149%] [font-family:'Outfit',Helvetica] [font-feature-settings:'liga'_off,'clig'_off]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          See why agencies are making the switch. The choice becomes obvious
          when you compare.
        </motion.p>
      </motion.div>

      {/* Comparison Cards */}
      <div className="flex md:flex-row gap-6 md:gap-8 relative justify-center overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
        <div className="flex gap-6 md:gap-8 min-w-full md:min-w-0">
          {/* 9Figures Card */}
          <motion.div
            className="flex-1  min-w-[320px] md:min-w-0 px-6 md:px-12 py-6 md:py-8 rounded-[20px] flex flex-col gap-4 md:gap-6 bg-[rgba(6,6,41,0.3)]"
            style={{
              boxShadow:
                "-564px 422px 197px 0px rgba(0,168,240,0), -361px 270px 180px 0px rgba(0,168,240,0.01), -203px 152px 152px 0px rgba(0,168,240,0.03), -90px 68px 113px 0px rgba(0,168,240,0.04), -23px 17px 62px 0px rgba(0,168,240,0.05)",
            }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-[24px] md:text-[36px] w-full md:w-60 leading-[1.1]">
              <span className="bg-gradient-to-r from-white to-[#afbefa] bg-clip-text text-transparent font-semibold">
                The
              </span>
              <span className="text-[#fd0] font-semibold italic font-serif">
                {" "}
                9-Figure{" "}
              </span>
              <span className="bg-gradient-to-r from-white to-[#afbefa] bg-clip-text text-transparent font-semibold">
                MetaScale
              </span>
            </h3>

            <motion.div
              className="flex flex-col gap-2 md:gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                },
              }}
            >
              {nineScaleFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 p-3 md:p-4 rounded-lg border border-[#00a63e] bg-[#0e1c3d]"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.4, ease: "easeOut" },
                    },
                  }}
                >
                  <div className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] rounded-full bg-[#00a63e] flex items-center justify-center flex-shrink-0">
                    <svg
                      width="12"
                      height="8"
                      viewBox="0 0 12 8"
                      fill="none"
                      className="w-[10px] h-[6px] md:w-3 md:h-2"
                    >
                      <path
                        d="M1 4L4.5 7.5L11 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-white text-[14px] md:text-[18px] leading-[1.49]">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* VS Badge */}
          <motion.div
            className="absolute max-sm:-right-4 z-10  md:left-[47%] top-[45%] md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56px] h-[56px] md:w-[72px] md:h-[72px] rounded-full bg-[#2ba275] border-[4px] md:border-[5px] border-[#0d203d] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-white text-[22px] md:text-[29px] font-bold uppercase">
              vs
            </span>
          </motion.div>

          {/* Traditional Card */}
          <motion.div
            className="flex-1 min-w-[320px] md:min-w-0 px-6 md:px-12 py-6 md:py-8 rounded-[20px] flex flex-col gap-4 md:gap-6 bg-[rgba(6,6,41,0.3)]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-[24px] md:text-[36px] leading-[1.1] w-full md:w-60">
              <span className="text-white font-semibold">Traditional </span>
              <span className="text-[#ff6067] font-semibold italic font-serif">
                {" "}
                Ad{" "}
              </span>
              <span className="text-white font-semibold">Accounts</span>
            </h3>

            <motion.div
              className="flex flex-col gap-2 md:gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                },
              }}
            >
              {traditionalFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 p-3 md:p-4 rounded-lg border border-[#ff9e9e] bg-[#0e1c3d]"
                  style={{ boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)" }}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.4, ease: "easeOut" },
                    },
                  }}
                >
                  <Image
                    src={feature.logo}
                    alt=""
                    width={22}
                    height={22}
                    className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] flex-shrink-0"
                  />
                  <span className="text-white text-[14px] md:text-[18px] leading-[1.49]">
                    {feature.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <div className="w-full px-6 lg:px-20">
      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="text-[#e0e6fa] text-[18px] md:text-[24px] font-bold leading-[26px] md:leading-[32px] flex-1 text-center md:text-left">
          The choice is clear. Make the switch today.
        </p>
        {/* <button className="flex items-center gap-3 bg-[#fd0] px-6 md:px-8 py-3 rounded-lg shadow-[4px_4px_0px_0px_white] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_white] transition-all w-full md:w-auto justify-center">
          <span className="text-black text-[16px] md:text-[18px] font-medium capitalize tracking-[-0.9px]">
            Scale Up Call
          </span>
          <Image
            src={imgArrowUpRight}
            alt=""
            width={20}
            height={20}
            unoptimized
          />
        </button> */}
        <button className="group relative flex items-center justify-center bg-[#fd0] hover:bg-[#fd0]/90 px-6 md:px-8 h-[50px] rounded-lg shadow-[4px_4px_0px_0px_white] hover:shadow-none transition-all duration-300 overflow-hidden w-full md:w-[223px]">
          <span className="absolute inset-0 flex items-center justify-center text-black text-[16px] md:text-[18px] font-medium tracking-[-0.9px] transition-transform duration-300 group-hover:-translate-y-full">
            Become A Partner
            <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-black text-[16px] md:text-[18px] font-medium tracking-[-0.9px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
            Scale Up Call
            <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </button>
      </motion.div></div>
    </section>
  );
};
