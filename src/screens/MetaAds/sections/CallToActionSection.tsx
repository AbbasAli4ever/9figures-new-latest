"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const companyLinks = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Career",
  "content-marketing",
];

const socialLinks = [
  { name: "Facebook", icon: "/phone.svg" },
  { name: "Instagram", icon: "/phone-2.svg" },
  { name: "Tiktok", icon: "/phone-5.svg" },
  { name: "Youtube", icon: "/phone-4.svg" },
  { name: "Linkedin", icon: "/phone-3.svg" },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="relative w-full flex flex-col">
      <div
        className="absolute z-0 opacity-20 hidden md:block"
        style={{
          width: "2320px",
          height: "1378px",
          borderRadius: "2320px",
          background:
            "radial-gradient(50% 50% at 50% 50%, #A521BF 0%, rgba(165, 33, 191, 0.00) 100%)",
          filter: "blur(174.85px)",
        }}
      ></div>

      <div className="md:hidden absolute w-[559.655px] h-[120.877px] bottom-0 -left-10 rounded-[559.655px] opacity-100 [background:radial-gradient(50%_50%_at_50%_50%,#a521bfcb_0%,rgba(33,101,191,0)_100%)] blur-[81px] pointer-events-none"></div>

      <div className="flex w-full relative flex-col items-start gap-2.5 px-6 md:px-[100px] py-16 md:py-[150px] ">
        <motion.div
          className="flex max-w-[1240px] mx-auto flex-col items-center gap-4 md:gap-5 px-6 md:px-[203px] py-10 md:py-16 relative self-stretch w-full bg-headings rounded-[24px] md:rounded-[32px] overflow-hidden border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[24px] md:before:rounded-[32px] before:[background:linear-gradient(160deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Badge
              variant="outline"
              className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-[#ffffff0d] rounded-[5555px] border-[#fdc700] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
            >
              <Image
                className="w-5 h-5 md:w-6 md:h-6"
                alt="UsersIcon icon"
                src="/MetaAssets/flowbite-users-solid.svg"
                width={24}
                height={24}
              />
              <span className="[font-family:'Outfit',Helvetica] font-normal text-[#fdc700] text-sm md:text-base tracking-[0] leading-5 md:leading-6 whitespace-nowrap">
                Join 200+ Agencies
              </span>
            </Badge>
          </motion.div>

          <div className="absolute top-[389px] left-[calc(50.00%_-_720px)] w-[1440px] h-[1691px] pointer-events-none hidden md:block">
            <div className="absolute top-[234px] left-[calc(50.00%_-_720px)] w-[1440px] h-[1457px] opacity-20 bg-[url(/1.svg)] bg-[100%_100%]" />
            <div className="absolute top-0 left-[calc(50.00%_-_510px)] w-[1019px] h-[1019px] flex opacity-20">
              <Image
                className="mt-[-16.9px] ml-[-24.4px]"
                alt="Decorative element"
                src="/MetaAssets/2.svg"
                width={1068}
                height={212}
              />
            </div>
          </div>

          <motion.div
            className="flex flex-col w-full md:w-[1148px] items-center justify-center gap-6 md:gap-8 relative md:ml-[-157.00px] md:mr-[-157.00px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex flex-col items-center justify-center gap-4 md:gap-8 relative self-stretch w-full">
              <motion.h2
                className="w-full md:w-[834px] [font-family:'Outfit',Helvetica] font-bold text-dart-contente0e6fa text-[21px] md:text-[66px] text-center tracking-[-0.28px] md:tracking-[-0.66px] leading-[34px] md:leading-[72.6px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                Ready to Stop Worrying About Your Accounts?
              </motion.h2>

              <motion.p
                className="self-stretch [font-family:'Outfit',Helvetica] font-normal text-dart-contentc5c8da text-base md:text-xl text-center tracking-[-0.5px] md:tracking-[-1.00px] leading-[24px] md:leading-[29.8px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                Join 200+ agencies who have moved their infrastructure to
                <br className="hidden md:block" />
                MetaScale and never looked back.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 relative w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Button
                size="lg"
                className="inline-flex items-center gap-2 px-6 md:px-8 py-5 md:py-7 bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 rounded-[555px] [font-family:'Outfit',Helvetica] font-semibold text-headings text-base md:text-lg w-full md:w-auto"
              >
                Get Your Agency Account Today
                <Image
                  alt="arrow"
                  width={26}
                  height={26}
                  src="/MetaAssets/buttonIcon.svg"
                  className="w-[26px] max-sm:w-[20px] max-sm:h-[20px] h-[26px] animate-bounce-arrow"
                />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="inline-flex items-center gap-2 px-6 md:px-8 py-5 md:py-8 rounded-[32px] border-[#dfe5f9] [font-family:'Outfit',Helvetica] bg-transparent font-semibold text-dart-contente0e6fa text-base md:text-lg hover:bg-transparent w-full md:w-auto"
              >
                Schedule a Demo
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Badge className="inline-flex max-sm:hidden items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-[5555px] bg-[#00000001] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-transparent">
              <Image
                className="w-5 h-5 md:w-6 md:h-6"
                alt="ShieldIcon icon"
                src="/MetaAssets/icon-1.svg"
                width={24}
                height={24}
              />
              <span className="[font-family:'Outfit',Helvetica] font-normal text-[#7af1a7] text-xs md:text-base tracking-[0] leading-5 md:leading-6 whitespace-nowrap">
                30-day money-back guarantee. No questions asked
              </span>
            </Badge>
          </motion.div>
        </motion.div>
      </div>

      <footer className="relative bg-[#0c112a] overflow-hidden">
        <div
          className="absolute opacity-30 -left-20 hidden md:block"
          style={{
            width: "2119px",
            height: "1158px",
            borderRadius: "2119px",
            background:
              "radial-gradient(50% 50% at 50% 50%, #A521BF 0%, rgba(165, 33, 191, 0.00) 100%)",
            filter: "blur(174.85px)",
          }}
        ></div>

        <Image
          className="absolute top-[-162px] left-[-197px] pointer-events-none hidden md:block"
          alt="Decorative vector"
          src="/MetaAssets/vector.svg"
          width={744}
          height={523}
        />

        <Image
          className="absolute top-[85px] left-[289px] pointer-events-none hidden md:block"
          alt="Decorative vector"
          src="/MetaAssets/vector.svg"
          width={744}
          height={523}
        />

        <Image
          className="absolute top-80 left-[780px] pointer-events-none hidden md:block"
          alt="Decorative vector"
          src="/MetaAssets/vector.svg"
          width={744}
          height={523}
        />
      </footer>
    </section>
  );
};
