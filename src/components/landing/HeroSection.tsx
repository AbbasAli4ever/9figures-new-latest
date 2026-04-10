"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "../ui/badge";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative bg-[url('/hero-banner.svg')] min-h-[700px] sm:min-h-[800px] lg:min-h-[895px] pt-[65px] bg-cover bg-center bg-no-repeat pb-20 overflow-hidden">
      <div className="pt-[80px] relative text-center max-w-[893px] mx-auto px-6 sm:px-0">
        <Badge
          variant="outline"
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 md:px-[18px] py-1.5 sm:py-2 bg-[rgba(236,66,72,0.10)] rounded-[48px] backdrop-blur-[2.5px] border border-solid border-[rgba(236,66,72,0.30)] hover:bg-[#d0323230]"
        >
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <g clipPath="url(#clip0_147_3809)">
                <path
                  d="M16.2493 11.25C16.2509 11.5048 16.1734 11.7539 16.0276 11.9629C15.8819 12.1719 15.6749 12.3306 15.4352 12.4172L11.4055 13.9063L9.92115 17.9391C9.83324 18.1779 9.6742 18.384 9.46549 18.5295C9.25677 18.6751 9.00843 18.7532 8.75396 18.7532C8.49949 18.7532 8.25114 18.6751 8.04243 18.5295C7.83371 18.384 7.67467 18.1779 7.58677 17.9391L6.09302 13.9063L2.06021 12.4219C1.8214 12.334 1.61531 12.1749 1.46973 11.9662C1.32415 11.7575 1.24609 11.5092 1.24609 11.2547C1.24609 11.0002 1.32415 10.7519 1.46973 10.5432C1.61531 10.3344 1.8214 10.1754 2.06021 10.0875L6.09302 8.59375L7.5774 4.56094C7.6653 4.32213 7.82434 4.11604 8.03305 3.97046C8.24177 3.82488 8.49011 3.74682 8.74458 3.74682C8.99905 3.74682 9.2474 3.82488 9.45611 3.97046C9.66483 4.11604 9.82387 4.32213 9.91177 4.56094L11.4055 8.59375L15.4383 10.0781C15.6782 10.1655 15.885 10.3251 16.0303 10.535C16.1755 10.7449 16.2521 10.9947 16.2493 11.25ZM11.8743 3.75H13.1243V5C13.1243 5.16576 13.1901 5.32473 13.3073 5.44194C13.4245 5.55915 13.5835 5.625 13.7493 5.625C13.915 5.625 14.074 5.55915 14.1912 5.44194C14.3084 5.32473 14.3743 5.16576 14.3743 5V3.75H15.6243C15.79 3.75 15.949 3.68415 16.0662 3.56694C16.1834 3.44973 16.2493 3.29076 16.2493 3.125C16.2493 2.95924 16.1834 2.80027 16.0662 2.68306C15.949 2.56585 15.79 2.5 15.6243 2.5H14.3743V1.25C14.3743 1.08424 14.3084 0.925269 14.1912 0.808058C14.074 0.690848 13.915 0.625 13.7493 0.625C13.5835 0.625 13.4245 0.690848 13.3073 0.808058C13.1901 0.925269 13.1243 1.08424 13.1243 1.25V2.5H11.8743C11.7085 2.5 11.5495 2.56585 11.4323 2.68306C11.3151 2.80027 11.2493 2.95924 11.2493 3.125C11.2493 3.29076 11.3151 3.44973 11.4323 3.56694C11.5495 3.68415 11.7085 3.75 11.8743 3.75ZM18.7493 6.25H18.1243V5.625C18.1243 5.45924 18.0584 5.30027 17.9412 5.18306C17.824 5.06585 17.665 5 17.4993 5C17.3335 5 17.1745 5.06585 17.0573 5.18306C16.9401 5.30027 16.8743 5.45924 16.8743 5.625V6.25H16.2493C16.0835 6.25 15.9245 6.31585 15.8073 6.43306C15.6901 6.55027 15.6243 6.70924 15.6243 6.875C15.6243 7.04076 15.6901 7.19973 15.8073 7.31694C15.9245 7.43415 16.0835 7.5 16.2493 7.5H16.8743V8.125C16.8743 8.29076 16.9401 8.44973 17.0573 8.56694C17.1745 8.68415 17.3335 8.75 17.4993 8.75C17.665 8.75 17.824 8.68415 17.9412 8.56694C18.0584 8.44973 18.1243 8.29076 18.1243 8.125V7.5H18.7493C18.915 7.5 19.074 7.43415 19.1912 7.31694C19.3084 7.19973 19.3743 7.04076 19.3743 6.875C19.3743 6.70924 19.3084 6.55027 19.1912 6.43306C19.074 6.31585 18.915 6.25 18.7493 6.25Z"
                  fill="url(#paint0_linear_147_3809)"
                />
              </g>
              <defs>
                <linearGradient
                  id="paint0_linear_147_3809"
                  x1="10.3102"
                  y1="0.625"
                  x2="10.3102"
                  y2="18.7532"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#DDD6FE" />
                  <stop offset="1" stopColor="#F26A6F" />
                </linearGradient>
                <clipPath id="clip0_147_3809">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </span>
          <span className="font-satoshi font-[500] text-[#d03232] text-xs sm:text-sm md:text-[14px] text-center tracking-[0] leading-[17.6px]">
            A 9Figures Company
          </span>
        </Badge>
        <h1 className="lg:text-[72px] text-[32px] mt-[20px] font-bold leading-[101.1%] tracking-[-2.16px] mb-[16px] text-white/80 font-satoshi">
          The{" "}
          <span className="px-1 lg:text-[72px] text-[32px] font-[900] italic leading-[101.1%] tracking-[-2.16px] bg-[radial-gradient(50%_50%_at_50%_50%,#F86E73_34.13%,#FFFFFF_100%)] bg-clip-text text-transparent font-satoshi">
            #1. reason
          </span>{" "}
          brands
          <br />
          Bottle Neck has nothing
          <br />
          to do with ads.
        </h1>

        <p className="text-[#AFABAE] font-satoshi text-[16px] max-w-[687px] mx-auto mb-[16px] leading-normal">
          Your creatives are converting. Your ROAS is dialed. Your email flows
          are printing money on autopilot. Then fulfillment breaks &mdash; and
          you watch helplessly as refund requests pile up, tracking complaints
          spike, and the brand you spent months building starts crumbling at the
          last mile.
        </p>
        <div className="max-w-[640px] mx-auto px-[40px] py-[20px] rounded-[20px] border-l-[3px] border-l-[rgba(236,66,72,0.30)] bg-[rgba(236,66,72,0.10)] backdrop-blur-[3px]">
          <p className="text-center text-white text-[14px] leading-[160%] font-satoshi font-bold">
            The real scaling bottleneck was never your ad account. It's the gap
            between the team spending your ad budget and the warehouse shipping
            your product. When those two systems can't talk to each other,
            growth cracks under its own weight.
          </p>
        </div>
        <div className="flex flex-col items-center">
  <h4 className="text-white text-[16px] font-[900] font-satoshi mt-[16px]">
          <i>We closed that gap. Permanently.</i>
        </h4>
        <div className="flex items-center flex-wrap justify-center gap-4" style={{marginTop:'62px'}}>
<Link href="https://calendly.com/d/cxvs-r6z-dfg/swiftnine-hk-setup-consultation" target="_blank" className="flex items-center gap-2">
          <Button className="bg-[#EC4248] text-white font-satoshi hover:bg-primary/90 rounded-[16px] px-8 py-6 text-[18px] font-[700]">
            Get Your Free Quote {""}{" "}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.175 9H0V7H12.175L6.575 1.4L8 0L16 8L8 16L6.575 14.6L12.175 9Z"
                fill="white"
                fillOpacity="0.8"
              />
            </svg>  
          </Button>
          </Link>
          <Link href={"#testimonials"}>
          <Button
            variant="outline"
            className="rounded-[16px] px-8 py-6 text-[18px] font-satoshi font-[700] bg-black text-white border-white/10 hover:bg-white hover:text-black"
          >
            See The Mechanism
          </Button>
          </Link>
        </div>
        </div>
      
        {/* </motion.div> */}

        {/* Stats */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: "71K+", label: "Orders Fulfilled" },
            { value: "61M+", label: "Revenue Generated" },
            { value: "60+", label: "Active Brands" },
            { value: "30K+", label: "Products Managed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-foreground">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div> */}
      </div>
    </section>
  );
};

export default HeroSection;
