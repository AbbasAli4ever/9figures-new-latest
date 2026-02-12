"use client";

import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqData = [
  {
    id: "item-1",
    question: "What happens if my account gets restricted?",
    answer:
      "We replace it for free within 24 hours. Our accounts are backed by official Meta partnerships, so restrictions are extremely rare. But if it happens, we handle it immediately at no additional cost to you.",
    defaultOpen: true,
  },
  {
    id: "item-2",
    question: "Do you allow black hat or grey hat tactics?",
    answer:
      "Target the keywords that lead to explosive conversions. Our paid search experts will assist you in establishing strong foundations and perfecting the nuances of Performance Max, Google Search, Display, Play Store, App Store, and more. They will collaborate with you to develop strategies, set up bids, and optimize to ensure that your brand stands out in a competitive search environment.",
    defaultOpen: false,
  },
  {
    id: "item-3",
    question: "How do I top up my balance?",
    answer:
      "If you're aiming to broaden your marketing channel portfolio, our team of affiliate specialists can assist you in creating a well-designed program that generates additional revenue without undermining your other marketing strategies. Write the words that make the search engines sing. Our SEO specialists create SEO content strategies, perform audits, conduct research keywords, handle technical SEO, devise link-building strategies, and optimize along the way.",
    defaultOpen: false,
  },
  {
    id: "item-4",
    question: "Can I manage multiple brands under one account?",
    answer:
      "Increase the number of visitors to your website who convert. Our CRO specialists concentrate on improving the user experience through landing page iterations, website audits, A/B testing, call-to-action element optimization, and overall user journey refinement.",
    defaultOpen: false,
  },
  {
    id: "item-5",
    question: "What's the onboarding process like?",
    answer:
      "Bring your product to market with the assistance of product marketing specialists that can assist you with audience segmentation, positioning and messaging development, go-to-market launch strategy, and the creation of actionable materials",
    defaultOpen: false,
  },
  {
    id: "item-6",
    question: "What kind of support do you provide?",
    answer:
      "Are you prepared to go beyond digital? With highly targeted podcasts, radio, OTT, and linear television advertising campaigns that match the return on investment of digital channels, our offline team assists businesses in growing",
    defaultOpen: false,
  },
];

export const FAQSection = (): JSX.Element => {
  return (
    <section className="relative max-w-[1240px] w-full mx-auto px-6 md:px-0 py-16 md:py-[150px]">
      <div
        className="absolute -bottom-10 hidden md:block"
        style={{
          width: "1077px",
          height: "584px",
          borderRadius: "39776372px",
          opacity: 0.5,
          background: "rgba(152, 16, 250, 0.10)",
          filter: "blur(94.83px)",
        }}
      ></div>
      <div className="absolute top-[150px] left-[50px] md:left-[100px] w-[400px] md:w-[876px] h-[100px] md:h-[168px] bg-[#9810fa1a] rounded-[39776372px] blur-[60px] md:blur-[94.83px] opacity-50" />

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-[1440px] mx-auto">
        <motion.div
          className="flex flex-col justify-start gap-8 md:gap-14"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h2
            className="[font-family:'Outfit',Helvetica] font-bold text-white text-[32px] md:text-[66px] tracking-[0] leading-[38px] md:leading-[72.6px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hidden md:block"
          >
            <Image
              className=""
              alt="Freepik create"
              src="/MetaAssets/freepik--create-img1-like-this-but-the-sectiond-box-should---652.png"
              width={320}
              height={284}
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.3 },
            },
          }}
        >
          <Accordion
            type="single"
            collapsible
            defaultValue="item-1"
            className="w-full space-y-2"
          >
            {faqData.map((faq, index) => (
              <motion.div
                key={faq.id}
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <AccordionItem
                  value={faq.id}
                  className="bg-[#0606294c] rounded-[16px] md:rounded-[20px] border-none overflow-hidden"
                >
                  <AccordionTrigger className="px-4 md:px-6 py-4 md:py-6 hover:no-underline [&[data-state=open]]:border-l-[3px] [&[data-state=open]]:border-l-white">
                    <span className="[font-family:'Outfit',Helvetica] font-semibold text-white text-lg md:text-2xl tracking-[0] leading-[26px] md:leading-[34px] text-left">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 md:px-6 pb-4 md:pb-6">
                    <p className="font-p2 font-[number:var(--p2-font-weight)] text-graygray-200 text-sm md:text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[22px] md:leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
