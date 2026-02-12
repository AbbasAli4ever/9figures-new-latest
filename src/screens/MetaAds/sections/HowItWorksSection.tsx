"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const stepsData = [
  {
    number: "1",
    title: "Apply",
    description:
      "Submit your business details for a quick compliance check. Takes less than 5 minutes.",
    bgColor: "bg-headings",
    frameImage: "/MetaAssets/frame-21-2.png",
    groupImage: "/MetaAssets/group-6.png",
    groupImageClass: "absolute -top-10 -right-10 w-[243px] h-[233px]",
    hasFrameBackground: false,
    numberOpacity: "opacity-100",
  },
  {
    number: "2",
    title: "Onboard",
    description:
      "Get your high-limit account and dedicated dashboard set up in under 24 hours.",
    bgColor: "bg-headings",
    frameImage: "/MetaAssets/frame-21-2.png",
    groupImage: "/MetaAssets/group-7.png",
    groupImageClass: "absolute -top-10 -right-10 w-[243px] h-[233px]",
    hasFrameBackground: true,
    numberOpacity: "opacity-50",
  },
  {
    number: "3",
    title: "Scale",
    description:
      "Start running ads with peace of mind that your infrastructure is rock solid.",
    bgColor: "bg-headings",
    frameImage: "/MetaAssets/frame-21-2.png",
    groupImage: "/MetaAssets/group-9.png",
    groupImage2: "/MetaAssets/group-10.png",
    groupImageClass: "absolute -top-10 -right-10 w-[243px] h-[233px]",
    hasFrameBackground: true,
    numberOpacity: "opacity-50",
  },
];

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#0c112a] py-16 md:py-24 overflow-hidden">
      {/* <Image
        src="/leftGradient.svg"
        alt=""
        width={1348}
        height={1113}
        className="absolute left-[134px] bottom-[-246px] w-[213px] h-[1348px] -rotate-90 pointer-events-none"
      /> */}
      <div
        className="absolute opacity-40 -top-32 hidden md:block z-0"
        style={{
          width: "213px",
          height: "1348px",
          transform: "rotate(-90deg)",
          borderRadius: "1348px",
          background:
            "radial-gradient(50% 50% at 50% 50%, #A521BF 0%, rgba(165, 33, 191, 0.00) 100%)",
          filter: "blur(174.85px)",
        }}
      ></div>
      <div className="absolute z-0 -right-48 md:-right-96 top-10 w-[600px] md:w-[1149px] h-[400px] md:h-[800px] rounded-[574.5px/400px] blur-[30px] md:blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56]" />

      <div className="container relative mx-auto px-6 md:px-4 max-w-[1240px] z-10">
        <div className="flex flex-col items-center gap-8 md:gap-12 z-10">
          <motion.div
            className="flex flex-col gap-4 items-center text-center max-w-[1240px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="self-stretch text-center">
              <motion.span
                className="text-[#C5C8DA] text-[34px] md:text-[44px] font-bold leading-[32px] md:leading-[48.4px] break-words [font-family:'Outfit',Helvetica]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                From Onboarding to
                <br />
              </motion.span>
              <motion.span
                className="text-[#FFDD00] text-[34px] md:text-[66px] font-semibold italic leading-[42px] md:leading-[72.6px] break-words [font-family:'Playfair_Display',serif]"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Launch
              </motion.span>
              <motion.span
                className="text-white text-[34px] md:text-[66px] font-bold leading-[42px] md:leading-[72.6px] break-words [font-family:'Outfit',Helvetica]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                {" "}
                in &lt;24 Hours
              </motion.span>
            </div>
            <motion.p
              className="w-full md:w-[682px] text-center text-[20px] md:text-[20px] font-normal leading-[24px] md:leading-[29.8px] break-words [font-family:'Outfit',Helvetica]"
              style={{ color: "rgba(255, 254.99, 254.98, 0.60)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Getting started is simple. We've streamlined the entire process so
              you can focus on running profitable campaigns.
            </motion.p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2, delayChildren: 0.3 },
              },
            }}
          >
            {stepsData.map((step, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.95 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <Card
                  className={`relative pb-8 h-[400px] md:pb-10 flex-1 ${step.bgColor} rounded-xl overflow-hidden border-none shadow-[inset_0px_1px_0px_#ffffff40] transition-colors duration-300 hover:bg-[#080A51] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-xl before:[background:linear-gradient(180deg,rgba(255,255,255,0.5)_8%,rgba(153,153,153,0)_20%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none`}
                >
                  <CardContent className="flex flex-col items-start gap-4 md:gap-6 p-6 md:p-12">
                    {step.hasFrameBackground ? (
                      <div className="absolute top-[-154px] left-[-153px] w-[1440px] h-[337px] [background:url(/frame-21-2.png)_50%_50%_/_cover]" />
                    ) : (
                      <Image
                        className="absolute top-0 left-0"
                        alt="Frame"
                        src={step.frameImage}
                        width={392}
                        height={229}
                      />
                    )}

                    <h3
                      className={`relative self-stretch mt-[-1.00px] ${step.numberOpacity} [font-family:'Outfit',Helvetica] font-semibold text-[#ffffff] text-[75px] md:text-[150px] tracking-[-1.00px] leading-[80px] md:leading-[120px]`}
                    >
                      {step.number}
                    </h3>

                    <h4 className="relative self-stretch font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#ffffff] text-[32px] md:text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                      {step.title}
                    </h4>

                    <p className="relative self-stretch bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-50 font-p1 font-[number:var(--p1-font-weight)] text-transparent text-[20px] md:text-[length:var(--p1-font-size)] tracking-[var(--p1-letter-spacing)] leading-[22px] md:leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                      {step.description}
                    </p>

                    <div className="absolute top-[calc(50.00%_-_1172px)] left-[calc(50.00%_-_473px)] w-[945px] h-[945px] bg-[#f3e7dc] rounded-[472.63px] border-[45.26px] border-solid border-[#155dfc] blur-[98.4px]" />

                    <Image
                      className={`${step.groupImageClass} max-sm:h-32 max-sm:w-32  md:block`}
                      alt="Group"
                      src={step.groupImage}
                      width={243}
                      height={233}
                    />

                    {step.groupImage2 && (
                      <Image
                        className={`${step.groupImageClass} max-sm:h-32 max-sm:w-32 max-sm:-right-5  md:block`}
                        alt="Group"
                        src={step.groupImage2}
                        width={245}
                        height={233}
                      />
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
