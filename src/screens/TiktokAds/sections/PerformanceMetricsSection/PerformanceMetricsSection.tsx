import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Separator } from "@/components/ui/separator";


const features = [
  {
    icon: "/TiktokAssets/container-3.svg",
    text: "Unlimited Spending",
  },
  {
    icon: "/TiktokAssets/container-4.svg",
    text: "Whitelisted Status",
  },
  {
    icon: "/TiktokAssets/container-7.svg",
    text: "0% Top-up Fees",
  },
  {
    icon: "/TiktokAssets/container-5.svg",
    text: "24/7 Support",
  },
];

export const PerformanceMetricsSection = (): JSX.Element => {
  return (
    <section className="relative  w-full min-h-[700px] h-[900px] md:h-[874px] bg-[#0C112A] overflow-hidden px-4 pt-12 sm:px-6 sm:pt-8 xl:min-h-screen xl:h-[1024px]">
      <div className="hidden sm:block absolute top-[600px] sm:top-[776px] left-1/2 -translate-x-1/2 w-full sm:w-[1948px] h-[516px] bg-[#3036FD] rounded-[974px/258px] blur-[337px]" />
      <div className="hidden sm:block absolute top-[600px] sm:top-[776px] left-1/2 -translate-x-1/2 w-full sm:w-[1324px] h-[546px] bg-[#4C99FF] rounded-[662px/273px] blur-[115px] opacity-60" />
      <div className="hidden sm:block absolute top-[700px] sm:top-[847px] left-1/2 -translate-x-1/2 w-full sm:w-[1034px] h-[374px] bg-[#FFFFFF] rounded-[517px/187px] blur-[185px] opacity-[0.78]" />
      <div className="hidden sm:block absolute top-[800px] sm:top-[969px] left-1/2 -translate-x-1/2 w-full sm:w-[1034px] h-[242px] bg-[#9FAFF3] rounded-[517px/121px] blur-[185px] opacity-[0.78]" />
      {/* Mobile gradient effects */}
      <div className="block sm:hidden absolute top-[600px] -translate-x-1/2 left-1/2 w-[357.76px] h-[541.84px] rounded-[541.84px] bg-[#4C9AFF] opacity-60 blur-[31px]" />
      <div className="block sm:hidden absolute top-[600px] -translate-x-1/2 left-1/2 w-[528.32px] h-[511.68px] rounded-[528.32px] bg-[#3037FD] blur-[91px]" />
      <div className="block sm:hidden absolute top-[700px] -translate-x-1/2 left-1/2 w-[280.8px] h-[372.32px] rounded-[372.32px] bg-white opacity-[0.78] blur-[50px]" />

      <div className="relative z-10 h-full max-w-[1240px] mx-auto">
        <div className="flex flex-col items-center justify-center gap-8 pt-10 sm:pt-[70px] md:pt-[80px] lg:pt-[100px] text-center">
          <div className="flex flex-col items-center justify-center gap-3 sm:gap-6">
             <Badge
              variant="outline"
              className="inline-flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 bg-[#ffffff0d] rounded-[5555px] border-[#609fdb] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] max-w-full"
            >
              <img className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" alt="Icon" src="/TiktokAssets/icon-9.svg" />
              <span className="[font-family:'Outfit',Helvetica] font-normal text-[#609fdb] text-xs sm:text-base text-center tracking-[0] leading-5 sm:leading-6">
                Trusted by 500+ Top-Tier E-com &amp; Affiliate Agencies
              </span>
            </Badge>
            <div className="relative w-full">
              <h1 className="w-full [font-family:'Playfair_Display',Helvetica] font-normal text-transparent text-6xl md:text-7xl xl:text-7xl tracking-[-2.16px] leading-tighter sm:leading-[72px] flex flex-wrap items-center justify-center gap-2">
                <span className="font-semibold italic text-[#FFDD00] tracking-[-1.56px] leading-tighter sm:leading-[66px] text-4xl sm:text-5xl md:text-[66px]">
                  Scale
                </span>
                <span className="[font-family:'Satoshi_Variable-Bold',Helvetica] font-bold text-[#DFE5F9] text-[40px] sm:text-[72px] md:text-[76px] tracking-[-1.73px] leading-tighter sm:leading-[76px]">
                  Your
                </span>
                <span className="inline-flex gap-1 md:gap-2 items-center">
                  <span className="[font-family:'Satoshi_Variable-Bold',Helvetica] font-bold text-[#DFE5F9] text-[40px] sm:text-[72px] md:text-[76px] tracking-[-1.73px] leading-tighter sm:leading-[76px]">Tiktok</span>
                  <img
                    className="w-[44px] h-[44px] md:w-[74px] md:h-[74px]"
                    alt="Decorative icon"
                    src="/TiktokAssets/tiktok3d.svg"
                  />
                  <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#FFDD00] tracking-[-1.56px] leading-tighter sm:leading-[66px] text-4xl sm:text-5xl md:text-[66px]">
                    Ads
                  </span>
                </span>
                <span className="[font-family:'Satoshi_Variable-Bold',Helvetica] font-bold text-[#DFE5F9] text-[40px] sm:text-[72px] md:text-[76px] tracking-[-1.73px] leading-tighter sm:leading-[76px]">Without Limits or Bans</span>
              </h1>
            </div>

            <p className="w-full max-w-[656px] [font-family:'Satoshi-Regular',Helvetica] font-normal text-dart-contente0e6fa text-base sm:text-lg text-center tracking-[-0.20px] leading-[30px] sm:leading-[33px]">
              Get instant access to premium, whitelisted TikTok Agency Accounts.
              Skip the spending caps, bypass automated bans, and start scaling
              your winning ads today.
            </p>
          </div>
 <div className="flex flex-col sm:flex-row items-center w-full justify-center gap-4 sm:gap-8">
          <Button
            className="group relative w-full max-w-full sm:max-w-[260px] h-[50px] bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 rounded-lg shadow-[4px_4px_0px_#FFFFFF] hover:shadow-none text-black transition-all duration-300 overflow-hidden"
           
          >
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-lg tracking-[-0.90px] transition-transform duration-300 group-hover:-translate-y-full">
              Become A Partner
              <img
                alt=""
                src="/GoogleAssets/arrow.svg"
                className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-lg tracking-[-0.90px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              Scale Up Call
              <img
                alt=""
                src="/GoogleAssets/arrow.svg"
                className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </Button>
          <Button
              variant="outline"
              className="w-full max-w-full sm:max-w-[193px] h-[50px] bg-[#ffdd000d] rounded-lg border-[#ffffff] shadow-[4px_4px_0px_#ffffff] [font-family:'Figtree',Helvetica] font-medium text-[#ffffff] text-lg text-center tracking-[-0.90px]"
            >
              View Pricing
            </Button>
</div>
          <div className="flex flex-wrap w-full items-center justify-center gap-2 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              {index > 0 && (
                <Separator
                  orientation="vertical"
                  className="h-8 w-px bg-white/20"
                />
              )}
              <div className="flex h-8 items-center justify-center gap-2">
                <img
                  className="w-8 h-8"
                  alt={feature.text}
                  src={feature.icon}
                />
                <span className="font-p3 font-[number:var(--p3-font-weight)] text-[#ffffff] text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] whitespace-nowrap [font-style:var(--p3-font-style)]">
                  {feature.text}
                </span>
              </div>
            </div>
          ))}
        </div>
        </div>

        <img
          className="w-full mx-auto max-w-[1006px] h-auto object-cover"
          alt="Dashboard Analytics"
          src="/TiktokAssets/image-328.png"
        />
      </div>
    </section>
  );
};
