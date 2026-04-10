"use client";
import Image from "next/image";

const growthEngineItems = [
  {
    bgClass: "bg-[url(/shape.svg)]",
    // pathSrc: path,
    label: "Meta, Google, TikTok ads",
  },
  {
    bgClass: "bg-[url(/image.svg)]",
    // pathSrc: path2,
    label: "Creative production",
  },
  {
    bgClass: "bg-[url(/shape-2.svg)]",
    // pathSrc: path3,
    label: "Email flows & CRO",
  },
  {
    bgClass: "bg-[url(/shape-3.svg)]",
    // pathSrc: path4,
    label: "Dedicated CMO strategy",
  },
];

const fulfillmentEngineItems = [
  {
    bgClass: "bg-[url(/shape-4.svg)]",
    // pathSrc: path5,
    label: "China sourcing & QC",
  },
  {
    bgClass: "bg-[url(/shape-5.svg)]",
    // pathSrc: path6,
    label: "30K+ sqm own warehouses",
  },
  {
    bgClass: "bg-[url(/shape-6.svg)]",
    // pathSrc: path7,
    label: "Same-day fulfillment",
  },
  {
    bgClass: "bg-[url(/shape-7.svg)]",
    // pathSrc: path8,
    label: "Discreet global shipping",
  },
];

export const UnifiedPipelineSection = () => {
  return (
    <section className="w-full relative ">
      <Image
        src="/list-side-gradient.svg"
        alt="gradient"
        className="max-w-full h-auto absolute left-0 top-[100px] max-[540px]:hidden"
        width={473}
        height={841}
      />
      <Image
        src={"/list-right-gradient.svg"}
        alt="gradient"
        className="max-w-full h-auto absolute right-0 top-[100px] max-[540px]:hidden"
        width={384}
        height={699}
      />
      <div className="absolute left-1/2 max-[540px]:hidden top-[20%] -translate-x-1/2 w-[90%] sm:w-[80%] md:w-[70%] lg:w-[60%] h-[200px] sm:h-[250px] md:h-[250px] rounded-full bg-[#EC4248]/40 blur-[120px] pointer-events-none"></div>
      <div className="relative max-w-[1200px] mx-auto flex flex-col items-center gap-[50px] px-[20px] sm:px-8 md:px-[32px] lg:px-0 py-[30px] sm:py-[70px]">
        {/* 🔥 Background Gradient */}

        

        {/* 🔹 Top Content */}
        <div className="flex flex-col items-center gap-4 max-w-[884px] w-full text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#ec42481a] rounded-full border border-[#ec42484c] backdrop-blur-[2.5px]">
            <span className="font-satoshi font-medium text-[#ec4248] text-sm">
              The Unique Mechanism
            </span>
          </div>

          <h2 className="bg-[linear-gradient(92deg,#EC4248_21.17%,#FFF_71.2%)] font-satoshi bg-clip-text text-transparent font-bold text-[32px] sm:text-[38px] md:text-[44px] leading-[110%]">
            Introducing <br /> The Unified Pipeline™
          </h2>

          <p className="max-w-[518px] w-full font-bold font-satoshi text-[#07B536] sm:text-white text-[16px] leading-[25.6px]">
            THE ONLY FULFILLMENT SYSTEM THAT'S WIRED DIRECTLY INTO YOUR GROWTH
            ENGINE.
          </p>

          <p className="max-w-[752px] w-full text-[#ADADAD] font-satoshi text-[16px] leading-[26px]">
            Here's why 9Figures Fulfillment works when every other 3PL
            eventually fails you:
            <br />
            <br />
            <span className="text-white font-medium">
              We're not just a fulfillment house. We're the same team that runs
              your paid media, builds your creatives, writes your emails,
              optimizes your landing pages, and manages your entire growth
              strategy.
            </span>
            <br />
            <br />
           That means when your media buyer sees a creative starting to ramp before it even hits scale  our warehouse team is already pre-staging inventory, allocating packing staff, and clearing express shipping lanes.
            <br />
            <br />
            <span className="text-white font-medium">
              Your supply chain doesn’t react to demand spikes. It anticipates
              them.
            </span>
          </p>
        </div>

        {/* 🔹 Cards Section */}
        <div className="relative flex flex-col lg:flex-row items-stretch sm:gap-20 gap-20 w-full">
          {/* 🔸 Left Card */}
          <div className="flex flex-col gap-6 p-6 flex-1 bg-[#00000033] rounded-[20px] border border-[#ec424833] backdrop-blur-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
            <h3 className="font-[900] text-white text-[24px] font-satoshi">
              Growth Engine
            </h3>

            <div className="flex flex-col gap-4 w-full">
              {growthEngineItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-5 py-3 w-full rounded-2xl border border-[#31415780] bg-[linear-gradient(117deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
                >
                  <div className={`relative w-5 h-5 ${item.bgClass}`}>
                    <Image
                      src="/check-circle-1.svg"
                      alt="check"
                      width={20}
                      height={20}
                    />
                  </div>

                  <span className="text-white text-sm font-bold font-satoshi">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 🔥 Center Text (FIXED) */}
          <div className=" lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none px-6">
            <span className="block -rotate-0 lg:-rotate-90 font-satoshi font-black text-2xl bg-[linear-gradient(92deg,#EC4248_21.17%,#FFF_71.2%)] bg-clip-text text-transparent whitespace-nowrap">
  Real-Time Signal
</span>
          </div>

          {/* 🔸 Right Card */}
          <div className="flex flex-col gap-6 p-6 flex-1 bg-[#00000033] rounded-[20px] border border-[#ec424833] backdrop-blur-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
            <h3 className="font-[900] text-white text-[24px] font-satoshi">
              Fulfillment Engine
            </h3>

            <div className="flex flex-col gap-4 w-full">
              {fulfillmentEngineItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-5 py-3 w-full rounded-2xl border border-[#31415780] bg-[linear-gradient(117deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
                >
                  <div className={`relative w-5 h-5 ${item.bgClass}`}>
                    <Image
                      src="/check-circle-1.svg"
                      alt="check"
                      width={20}
                      height={20}
                    />
                  </div>

                  <span className="text-white text-sm  font-bold font-satoshi">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedPipelineSection;
