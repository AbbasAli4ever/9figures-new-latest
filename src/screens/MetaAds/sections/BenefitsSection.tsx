"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const benefitCards = [
  {
    icon: "/MetaAssets/painsolutionsection-1.svg",
    title: "Stop the Ban Cycle",
    description:
      "Our accounts are white-listed through official Meta partnerships. No more random restrictions or account shutdowns killing your campaigns.",
  },
  {
    icon: "/MetaAssets/painsolutionsection-2.svg",
    title: "Instant Scaling",
    description:
      "No daily spend limits. Go from $50 to $50,000/day instantly. Scale your winning campaigns without artificial restrictions.",
  },
  {
    icon: "/MetaAssets/painsolutionsection.svg",
    title: "Real Human Support",
    description:
      "A dedicated Slack or WhatsApp channel with a rep who actually answers. No more waiting days for automated email responses.",
  },
];

export const BenefitsSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-6 md:px-0 py-16 md:py-[150px] relative">
      <div className="flex flex-col md:flex-row items-start gap-8">
        <motion.div
          className="flex-1 flex flex-col gap-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col w-full">
            <motion.span
              className="text-white text-[32px] md:text-[66px] font-bold leading-[38px] md:leading-[72.6px] break-words [font-family:'Outfit',Helvetica]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Why Top Agencies Switch to 9 Figure
              <br />
            </motion.span>
            <motion.span
              className="text-[#FFDD00] text-[32px] md:text-[66px] font-semibold italic leading-[38px] md:leading-[72.6px] break-words [font-family:'Playfair_Display',serif]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              MetaScale
            </motion.span>
          </div>
          <motion.p
            className="text-white/60 text-base md:text-[20px] leading-[1.49]"
            style={{ color: "rgba(255, 254.99, 254.98, 0.60)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            We've solved the three biggest problems in Meta advertising so you
            can focus on what matters: growing your business.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-col items-start gap-4 md:gap-8 flex-1 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.3 },
            },
          }}
        >
          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 w-full">
            {benefitCards.slice(0, 2).map((benefit, index) => (
              <motion.div
                key={index}
                className="flex-1 w-full"
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.95 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <Card className="h-full rounded-2xl border-[0.8px] border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]">
                  <CardContent className="flex flex-col items-center justify-center gap-4 md:gap-6 p-4 md:p-6">
                    <Image
                      className="w-12 h-12 md:w-16 md:h-16"
                      alt={benefit.title}
                      src={benefit.icon}
                      width={64}
                      height={64}
                    />
                    <div className="flex flex-col items-center gap-2 md:gap-3 w-full">
                      <h3 className="font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#ffffff] text-lg md:text-[length:var(--h4-CARD-font-size)] text-center tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                        {benefit.title}
                      </h3>
                      <p className="font-p3 font-[number:var(--p3-font-weight)] text-[#ffffffbf] text-sm md:text-[length:var(--p3-font-size)] text-center tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                        {benefit.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 w-full">
            <motion.div
              className="flex-1 w-full"
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.95 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Card className="h-full rounded-2xl border-[0.8px] border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]">
                <CardContent className="flex flex-col items-center justify-center gap-4 md:gap-6 p-4 md:p-6">
                  <Image
                    className="w-12 h-12 md:w-16 md:h-16"
                    alt={benefitCards[2].title}
                    src={benefitCards[2].icon}
                    width={64}
                    height={64}
                  />
                  <div className="flex flex-col items-center gap-2 md:gap-3 w-full">
                    <h3 className="font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#ffffff] text-lg md:text-[length:var(--h4-CARD-font-size)] text-center tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                      {benefitCards[2].title}
                    </h3>
                    <p className="font-p3 font-[number:var(--p3-font-weight)] text-[#ffffffbf] text-sm md:text-[length:var(--p3-font-size)] text-center tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                      {benefitCards[2].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              className="md:flex-1 w-full rounded-[20px]  md:rounded-[30px] overflow-hidden relative h-[200px] md:h-[250px]"
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.95 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
            >
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/MetaAssets/cardVid.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
