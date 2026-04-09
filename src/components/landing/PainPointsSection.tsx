"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  TrendingDown,
  Package,
  Clock,
  ShieldAlert,
  BarChart3,
} from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";

const rowOne = [
  {
    id: 1,
    image: "/card-1.svg",
    width: 207,
    height: 203,
    head: "The Logistics Trap and Customer Backlash",
    subHeading:
      'Tracking shows "Shipped from Guangzhou, China" — and your customer who paid $59 for a "premium" product files a chargeback',
  },
  {
    id: 2,
    image: "/card-2.svg",
    width: 261,
    height: 178,
    head: "The Unboxing Experience and Brand Perception",
    subHeading:
      "Your product arrives in a cheap poly bag with Chinese shipping labels. The unboxing experience kills your repeat purchase rate before it starts",
  },
];

const PainPointsSection = () => {
  return (
    <section className="sm:py-[70px] py-[24px] relative">
      <div className="mx-auto px-[20px] max-w-[1140px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-[32px] md:text-[44px] font-satoshi font-[900] leading-[110%] pb-[20px] bg-[linear-gradient(91deg,#EC4248_15.63%,#FFF_61.43%)] bg-clip-text text-transparent">
            You already know this pain.
          </h2>
          <p className="text-[16px] font-satoshi max-w-[694px] leading-[160%] text-[#ADADAD] mx-auto">
            You've felt it at 2 AM staring at a Shopify dashboard full of
            unfulfilled orders. You've felt it explaining to an angry customer
            why their "3–7 day delivery" is on day 19. You've felt it during
            Chinese New Year when your entire supply chain goes dark for three
            weeks and you can't do a damn thing about it. And the worst part?
          </p>
          <h4 className="text-white text-[16px] font-[900] font-satoshi mt-[30px]  uppercase">
            The better your ads perform, the faster your fulfillment falls
            apart.
          </h4>
        </motion.div>

        {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <point.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-sm leading-tight">
                  {point.title}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div> */}
        <div className="flex flex-col w-full gap-4 sm:gap-5 md:gap-6">
          <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            {/* Card 1 — Account Suspended */}
            {rowOne.map((items, index) => {
              return (
                <Card
                  key={index}
                  className="relative bg-[#1d1c20] py-[20px] lg:px-[32px] md:px-[18px] px-5 rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0"
                >
                  <div className=" max-[540px]:block hidden absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80.818px] h-[416.821px] rotate-[-94.595deg] bg-[linear-gradient(180deg,rgba(255,255,255,0.30)_10.91%,rgba(208,50,50,0.60)_81.25%,rgba(208,50,50,0.12)_100%)] blur-[34.588px] z-0"></div>
                  <CardContent
                    style={{ padding: "0" }}
                    className="relative flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center lg:h-[245px]"
                  >
                    {/* Decorative bg — desktop only */}
                    <Image
                      className="hidden lg:block absolute top-[142px] left-[-257px] w-[850px] h-[362px] pointer-events-none"
                      alt=""
                      src="/rectangle-5.svg"
                      width={800}
                      height={600}
                    />
                    <Image
                      className="hidden lg:block absolute top-[152px] left-[271px] w-[850px] h-[362px] pointer-events-none"
                      alt=""
                      src="/rectangle.svg"
                      width={700}
                      height={600}
                    />

                    {/* ✅ Image (FIXED SIZE) */}
                    <div className="shrink-0 flex justify-center items-center">
                      <Image
                        src={items.image}
                        alt="card Image"
                        width={items.width}
                        height={items.height}
                        className="z-50 object-contain"
                      />
                    </div>

                    {/* ✅ Text (FLEXIBLE BUT CONTROLLED) */}
                    <div className="flex-1 max-w-full lg:max-w-[260px] pt-4 lg:pt-0">
                      <h3 className="font-inter font-normal text-white text-[20px] md:text-[21px] leading-[25px]">
                        {items.head}
                      </h3>

                      <p className="font-inter font-extralight text-[#99A0AE] text-sm leading-[18px] pt-[10px] md:leading-[21px] break-words">
                        {items.subHeading}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Card 2 — Pending Payouts */}
            {/* <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
              <CardContent className="relative p-4 sm:p-5 md:p-6 flex flex-col lg:flex-row items-start gap-5 lg:items-center lg:h-[273px] lg:p-0">
             
                <Image
                  className="hidden lg:block absolute top-[149px] left-[-257px] w-[850px] h-[362px] pointer-events-none"
                  alt=""
                  src="/rectangle-5.svg"
                  width={800}
                  height={600}
                />
                <Image
                  className="hidden lg:block absolute top-[149px] left-[193px] w-[850px] h-[362px] pointer-events-none"
                  alt=""
                  src="/rectangle.svg"
                  width={800}
                  height={600}
                />

                
                <div className="relative shrink-0 w-full max-w-[291px] lg:absolute lg:top-[39px] lg:left-6">
                  <div className="flex flex-col gap-3 p-4 sm:p-[18px] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a] bg-[#8989890d]">
                    <div className="flex flex-col gap-[2.81px]">
                      <div className="[font-family:'Inter',Helvetica] font-bold text-[#d03232] text-xl sm:text-2xl tracking-[0] leading-[33px]">
                        $28,890.10
                      </div>
                      <div className="[font-family:'Inter',Helvetica] text-neutral-50 text-xs sm:text-sm leading-[19px] font-medium tracking-[0]">
                        Monthly Revenue
                      </div>
                    </div>
                    <Image
                      src="/bars.png"
                      alt="Revenue bars"
                      className="w-full h-auto"
                      width={800}
                      height={600}
                    />
                  </div>
                </div>

                
                <div className="flex flex-col items-start gap-2 sm:gap-3 flex-1 min-w-0 lg:absolute lg:top-[50px] lg:left-[341px]">
                  <h3 className="[font-family:'Inter',Helvetica] font-medium text-white text-lg sm:text-xl md:text-2xl tracking-[0] leading-6 sm:leading-7 md:leading-8">
                    Pending payouts
                  </h3>
                  <p className="w-full lg:w-[260px] [font-family:'Inter',Helvetica] font-extralight text-[#99A0AE] text-sm tracking-[0] leading-[18px] sm:leading-[21px]">
                    Your $47,000 (or $147,000 or $347,000) in pending payouts?
                    Held for 90-180 days. Good luck making payroll.
                  </p>
                </div>
              </CardContent>
            </Card> */}
          </div>
          <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-4">
            <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] border-0">
              {/* Gradient (now truly full width) */}
              <div className="hidden lg:block absolute bottom-0 left-0 w-full h-[60px] bg-gradient-to-t from-[#D03232]/40 via-[#D0323233]/20 to-transparent pointer-events-none" />
              <div className=" max-[540px]:block hidden absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80.818px] h-[416.821px] rotate-[-94.595deg] bg-[linear-gradient(180deg,rgba(255,255,255,0.30)_10.91%,rgba(208,50,50,0.60)_81.25%,rgba(208,50,50,0.12)_100%)] blur-[34.588px] z-0"></div>
              <CardContent className="relative p-4 sm:p-5 md:p-6 lg:h-[338px] lg:px-[32px] px-[18px] flex flex-col justify-between">
                <div className="relative z-10 sm:max-w-[311px] max-w-full pt-4 lg:pt-3">
                  <h3 className="text-white text-lg sm:text-xl md:text-[21px]">
                    The Scalability Wall and Fulfillment Risks
                  </h3>
                  <p className="text-[#99A0AE] text-sm pt-[9px]">
                    You scale past 500 orders/day and your 3PL starts missing
                    SLAs, sending wrong items, or just… going quiet
                  </p>
                </div>
                <div className="w-full text-center pt-4">
                  <Image
                    src={"/group-1.svg"}
                    alt="card Image"
                    width={303}
                    height={103}
                  />
                </div>
              </CardContent>
            </Card>
            <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl relative rounded-lg backdrop-blur-[58px] border-0 overflow-hidden">
              {/* Gradient (now truly full width) */}
              <div className="hidden lg:block absolute bottom-0 left-0 w-full h-[60px] rounded-b-3xl bg-gradient-to-t from-[#D03232]/40 via-[#D0323233]/20 to-transparent pointer-events-none" />
              <div className=" max-[540px]:block hidden absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80.818px] h-[416.821px] rotate-[-94.595deg] bg-[linear-gradient(180deg,rgba(255,255,255,0.30)_10.91%,rgba(208,50,50,0.60)_81.25%,rgba(208,50,50,0.12)_100%)] blur-[34.588px] z-0"></div>
              <CardContent className="relative p-4 sm:p-5 md:p-6 overflow-hidden lg:h-[338px] lg:px-[32px] px-[18px] flex flex-col justify-between">
                <div className="relative z-10 sm:max-w-[311px] max-w-full pt-4 lg:pt-3">
                  <h3 className="text-white text-lg sm:text-xl md:text-[21px]">
                    The Supply Chain Vulnerability
                  </h3>
                  <p className="text-[#99A0AE] text-sm pt-[9px]">
                    Your supplier vanishes during holidays — thousands of orders
                    stuck in limbo while disputes pile up and your ad account
                    burns cash
                  </p>
                </div>
                <div className="w-full text-center">
                  <Image
                    src={"/group-2.svg"}
                    alt="card Image"
                    width={264}
                    height={133}
                  />
                </div>
              </CardContent>
            </Card>
            <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] border-0">
              {/* Gradient (now truly full width) */}
              <div className="hidden lg:block absolute bottom-0 left-0 w-full h-[60px] bg-gradient-to-t from-[#D03232]/40 via-[#D0323233]/20 to-transparent pointer-events-none" />
              <div className=" max-[540px]:block hidden absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80.818px] h-[416.821px] rotate-[-94.595deg] bg-[linear-gradient(180deg,rgba(255,255,255,0.30)_10.91%,rgba(208,50,50,0.60)_81.25%,rgba(208,50,50,0.12)_100%)] blur-[34.588px] z-0"></div>
              <CardContent className="relative p-4 sm:p-5 md:p-6 lg:h-[338px] lg:px-[32px] px-[18px] flex flex-col justify-between">
                <div className="relative z-10 sm:max-w-[311px] max-w-full pt-4 lg:pt-3">
                  <h3 className="text-white text-lg sm:text-xl md:text-[21px]">
                    The Communication Breakdown in Operations
                  </h3>
                  <p className="text-[#99A0AE] text-sm pt-[9px]">
                    You're managing 4 separate vendors for sourcing, quality
                    control, packing, and shipping — and none of them talk to
                    each other or to your media buyer
                  </p>
                </div>
                <div className="w-full text-center pt-4">
                  <Image
                    src={"/group-3.svg"}
                    alt="card Image"
                    width={317}
                    height={123}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
          {/* Card 3 — Full width: They always side with the buyer */}
        </div>
        <div className="mt-[56px] max-w-[1120px]">
          <p className="text-[14px] font-normal text-[#D9D9D9] font-satoshi">
            Every one of these problems has the same root cause: your growth
            engine and your fulfillment engine are two completely disconnected
            systems managed by teams who never coordinate.
          </p>
          <p className="text-[14px] font-[500] font-satoshi text-white my-4">
            Your media buyer launches a winning creative. Orders spike 3x
            overnight. But your warehouse didn't get the memo. They don't have
            inventory pre-staged. They don't have staff allocated. By the time
            they catch up, your shipping times have blown past your delivery
            promise and the damage is done. Chargebacks. 1-star reviews. Dead
            LTV.
          </p>
          <p className="text-[14px] font-normal font-satoshi text-[#D9D9D9]">
            Your media buyer launches a winning creative. Orders spike 3x
            overnight. But your warehouse didn't get the memo. They don't have
            inventory pre-staged. They don't have staff allocated. By the time
            they catch up, your shipping times have blown past your delivery
            promise and the damage is done. Chargebacks. 1-star reviews. Dead
            LTV.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
