"use client";

import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "Is this service allowed?",
    answer:
      "Yes. Accounts are set up and managed following platform guidelines.",
    defaultOpen: true,
  },
  {
    id: "item-2",
    question: "Will my ads get suspended?",
    answer:
      "Target the keywords that lead to explosive conversions. Our paid search experts will assist you in establishing strong foundations and perfecting the nuances of Performance Max, Google Search, Display, Play Store, App Store, and more. They will collaborate with you to develop strategies, set up bids, and optimize to ensure that your brand stands out in a competitive search environment.",
  },
  {
    id: "item-3",
    question: "Do you manage ads for me?",
    answer:
      "If you're aiming to broaden your marketing channel portfolio, our team of affiliate specialists can assist you in creating a well-designed program that generates additional revenue without undermining your other marketing strategies. Write the words that make the search engines sing. Our SEO specialists create SEO content strategies, perform audits, conduct research keywords, handle technical SEO, devise link-building strategies, and optimize along the way.",
  },
  {
    id: "item-4",
    question: "How fast can I start?",
    answer:
      "Increase the number of visitors to your website who convert. Our CRO specialists concentrate on improving the user experience through landing page iterations, website audits, A/B testing, call-to-action element optimization, and overall user journey refinement.",
  },
  {
    id: "item-5",
    question: "Who should not use this?",
    answer:
      "Bring your product to market with the assistance of product marketing specialists that can assist you with audience segmentation, positioning and messaging development, go-to-market launch strategy, and the creation of actionable materials",
  },
  {
    id: "item-6",
    question: "What kind of support do you provide?",
    answer:
      "Are you prepared to go beyond digital? With highly targeted podcasts, radio, OTT, and linear television advertising campaigns that match the return on investment of digital channels, our offline team assists businesses in growing",
  },
];

export const PrecisionResultsSection = (): JSX.Element => {
  return (
    <section className="flex w-full flex-col max-w-[1440px] mx-auto gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:px-10 xl:flex-row xl:items-center xl:gap-12 xl:px-[100px] xl:py-16 relative">
      <div className="flex flex-col items-start gap-0 sm:gap-16 w-full">
        <h2 className="relative self-stretch [font-family:'Outfit',Helvetica] font-bold text-white text-[36px] sm:text-[48px] xl:text-[66px] text-start tracking-[0] leading-[1.05]">
          <span className="block">Frequently Asked</span> Questions
        </h2>
        <img
          src="/GoogleAssets/faqsimg.svg"
          alt="Frequently asked questions illustration"
          className="mx-auto absolute top-[90px] sm:top-auto left-[190px] sm:left-auto sm:relative w-full max-w-[70px] sm:max-w-[240px] h-auto xl:mx-0"
        />
      </div>

      <div className="flex flex-col items-start gap-2 w-full" data-aos="fade-up" data-aos-delay="100">
        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="w-full space-y-2"
        >
          {faqData.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="bg-[#0606294c] rounded-[20px] border-none px-6 relative overflow-hidden data-[state=open]:border-l-[3px] data-[state=open]:border-l-white"
            >
              <AccordionTrigger className="hover:no-underline py-6 [&[data-state=open]>svg]:rotate-180">
                <span className="[font-family:'Outfit',Helvetica] font-semibold text-white text-xl sm:text-2xl tracking-[0] leading-[34px] text-left">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <p className="font-p2 font-[number:var(--p2-font-weight)] text-[#CCC] text-[15px] sm:text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
