"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const imgStarterIcon =
  "https://www.figma.com/api/mcp/asset/cb4be304-10b2-4893-a594-0e3c9714d6a8";
const imgProIcon =
  "https://www.figma.com/api/mcp/asset/75e3a75f-b8e8-4d63-851a-f96234120f74";
const imgEnterpriseIcon =
  "https://www.figma.com/api/mcp/asset/87c95235-6c41-40e3-9a30-f0f93d3502af";
const imgCheckIcon =
  "https://www.figma.com/api/mcp/asset/c246f1f5-a974-4960-91ed-5ba48e45dfc8";

const plans = [
  {
    name: "Starter",
    height: "768px",
    icon: imgStarterIcon,
    iconGradient:
      "linear-gradient(135deg, rgb(49, 65, 88) 0%, rgb(29, 41, 61) 100%)",
    description: "Perfect for small agencies getting started",
    price: "$499",
    period: "/month",
    features: [
      "1 Meta Agency Account",
      "Up to $10k/day spend limit",
      "Email support (24hr response)",
      "Basic analytics dashboard",
      "Standard account protection",
    ],
    buttonText: "Get Started",
    buttonStyle: "outline",
    popular: false,
  },
  {
    name: "Pro",
    height: "806px",
    icon: imgProIcon,
    iconGradient:
      "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(230, 0, 118) 100%)",
    description: "For scaling brands and agencies",
    price: "$999",
    period: "/month",
    features: [
      "3 Meta Agency Accounts",
      "Unlimited daily spend",
      "Priority support (<15min response)",
      "Advanced analytics & insights",
      "Free account replacement",
      "Dedicated account manager",
      "Slack/WhatsApp integration",
    ],
    buttonText: "Get Started Now",
    buttonStyle: "primary",
    popular: true,
  },
  {
    name: "Enterprise",
    height: "768px",
    icon: imgEnterpriseIcon,
    iconGradient:
      "linear-gradient(135deg, rgb(225, 113, 0) 0%, rgb(245, 73, 0) 100%)",
    description: "For $100k+/month spenders",
    price: "Custom",
    period: "",
    features: [
      "Unlimited Meta Agency Accounts",
      "Unlimited daily spend",
      "VIP support (<5min response)",
      "Custom analytics & reporting",
      "Instant account replacement",
      "Dedicated Meta rep access",
      "White-label solutions",
      "Custom contract terms",
    ],
    buttonText: "Contact Sale",
    buttonStyle: "outline",
    popular: false,
  },
];

export const PricingSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1240px] mx-auto  relative">
      {/* Background Elements */}
      <div className="absolute md:left-[-363px] md:top-[90px] w-[876px] h-[876px] bg-[rgba(152,16,250,0.1)] blur-[95px] rounded-full opacity-100" />
      <div className="absolute right-[-200px] top-[420px] w-[805px] h-[705px] bg-[#2062ba] blur-[443px] rounded-full opacity-100" />

      <div className="relative flex flex-col gap-12 items-center">
        {/* Header */}
        <div className="flex flex-col gap-4 items-center text-center justify-center max-w-[807px]">
          <h2 className="self-stretch text-center text-[32px] w-[807px] md:text-[66px] font-bold leading-[110%] [font-family:'Outfit',Helvetica]">
            <motion.span
              className="bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Simple,{" "}
            </motion.span>
            <motion.span
              className="text-[#FFDD00] font-semibold italic leading-[110%] [font-family:'Playfair_Display',serif]"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Scalable <br className="md:hidden" />
            </motion.span>
            <motion.span
              className="bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {" "}
              Pricing
            </motion.span>
          </h2>
          <motion.p
            className="md:w-[666px] w-[300px] text-center text-[#FFFFFF99] text-[18px] font-normal md:leading-[149%] [font-family:'Outfit',Helvetica] [font-feature-settings:'liga'_off,'clig'_off]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            No hidden fees. No spend commissions. Just transparent pricing that
            grows with you.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <motion.div
          className="flex max-sm:flex-col gap-8 max-sm:items-center items-end w-full justify-center"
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
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`w-[304px] p-8 pb-[82px] rounded-[16px] border  flex flex-col gap-6 relative ${
                plan.popular
                  ? "border-[#2062ba] -mb-4 shadow-[0px_25px_50px_0px_rgba(129,147,226,0.1)] "
                  : "border-[rgba(49,65,88,0.5)]"
              }`}
              style={{
                height: plan.height,
                backgroundImage:
                  "linear-gradient(112deg, rgba(29, 41, 61, 0.5) 0%, rgba(15, 23, 43, 0.5) 100%)",
              }}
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
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#fdc700] px-3 py-2 rounded-full">
                  <span className="text-black text-[14px] font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-[14px] flex items-center justify-center"
                style={{ backgroundImage: plan.iconGradient }}
              >
                <Image
                  src={plan.icon}
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                />
              </div>
              <div>
                {/* Plan Name */}
                <h3 className="text-white text-[24px] font-bold leading-[32px]">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="text-[#90a1b9] text-[16px] leading-[24px]">
                  {plan.description}
                </p>
              </div>
              {/* Price */}
              <div className="flex items-end">
                <span className="text-white text-[48px] font-bold leading-[48px]">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-[#90a1b9] text-[18px] leading-[28px] ml-2">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Features */}
              <div className="flex flex-col gap-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Image
                      src={imgCheckIcon}
                      alt=""
                      width={20}
                      height={20}
                      className="mt-0.5"
                      unoptimized
                    />
                    <span className="text-[#cad5e2] text-[16px] leading-[24px]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}
              {plan.buttonStyle === "primary" ? (
                <button className="group absolute bottom-8 left-8 right-8 h-[50px] bg-[#fd0] hover:bg-[#fd0]/90 rounded-lg shadow-[4px_4px_0px_0px_white] hover:shadow-none transition-all duration-300 overflow-hidden">
                  <span className="absolute inset-0 flex items-center justify-center text-black text-[18px] font-medium tracking-[-0.9px] transition-transform duration-300 group-hover:-translate-y-full">
                    {plan.buttonText}
                    <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center text-black text-[18px] font-medium tracking-[-0.9px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    Scale Up Call
                    <ArrowUpRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </button>
              ) : (
                <button className="absolute bottom-8 left-8 right-8 px-8 py-3 rounded-lg border border-white bg-[rgba(255,221,0,0.05)] shadow-[4px_4px_0px_0px_white] text-white text-[18px] font-medium capitalize tracking-[-0.9px] hover:bg-white/10 transition-all">
                  {plan.buttonText}
                </button>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.div
          className="flex items-center gap-2 text-[16px] max-sm:hidden text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <span className="text-[#90a1b9]">All plans include</span>
          <span className="text-white font-bold">$0 spend fees</span>
          <span className="text-[#90a1b9]">and</span>
          <span className="text-white font-bold">24/7 account monitoring</span>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
