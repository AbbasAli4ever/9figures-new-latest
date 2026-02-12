import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  { label: "Home", href: "#" },
  {
    label: "Best Sellers",
    href: "https://kandyforscale.com/collections/best-sellers",
    external: true,
  },
  { label: "Google Ad Accounts", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Creative Portfolio", href: "#" },
];

const featureBadges = [
  { icon: "/GoogleAssets/tick.svg", text: "Used by agencies worldwide" },
  { icon: "/GoogleAssets/tick.svg", text: "Instant Top Ups" },
  { icon: "/GoogleAssets/tick.svg", text: "Unlimited Scaling" },
];

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-[700px] h-screen md:h-[874px] bg-[#0C112A] overflow-hidden px-4 pt-12 sm:px-6 sm:pt-16 xl:min-h-screen xl:h-[1024px]">
      <div className="hidden sm:block absolute top-[600px] sm:top-[776px] left-1/2 -translate-x-1/2 w-full sm:w-[1948px] h-[516px] bg-[#3036FD] rounded-[974px/258px] blur-[337px]" />
      <div className="hidden sm:block absolute top-[600px] sm:top-[776px] left-1/2 -translate-x-1/2 w-full sm:w-[1324px] h-[546px] bg-[#4C99FF] rounded-[662px/273px] blur-[115px] opacity-60" />
      <div className="hidden sm:block absolute top-[700px] sm:top-[847px] left-1/2 -translate-x-1/2 w-full sm:w-[1034px] h-[374px] bg-[#FFFFFF] rounded-[517px/187px] blur-[185px] opacity-[0.78]" />
      <div className="hidden sm:block absolute top-[800px] sm:top-[969px] left-1/2 -translate-x-1/2 w-full sm:w-[1034px] h-[242px] bg-[#9FAFF3] rounded-[517px/121px] blur-[185px] opacity-[0.78]" />
{/* Mobile gradient effects */}
        <div className="block sm:hidden absolute top-[500px] -translate-x-1/2 left-1/2 w-[357.76px] h-[541.84px] rounded-[541.84px] bg-[#4C9AFF] opacity-60 blur-[31px]" />
        <div className="block sm:hidden absolute top-[500px] -translate-x-1/2 left-1/2 w-[528.32px] h-[511.68px] rounded-[528.32px] bg-[#3037FD] blur-[91px]" />
        <div className="block sm:hidden absolute top-[600px] -translate-x-1/2 left-1/2 w-[280.8px] h-[372.32px] rounded-[372.32px] bg-white opacity-[0.78] blur-[50px]" />

      <div className="relative z-10 h-full max-w-[1240px] mx-auto">
        <div className="flex flex-col items-center justify-center gap-8 pt-10 sm:pt-[70px] md:pt-[80px] lg:pt-[120px] pb-10 sm:pb-32 text-center">
          <div className="flex flex-col items-center justify-center gap-0 sm:gap-6">
            <div className="relative w-full max-w-[926px] h-[130px] sm:h-[161px]" data-aos="fade-up" data-aos-delay="100">
              <h1 className="absolute top-0 left-0 w-full [font-family:'Playfair_Display',Helvetica] font-normal text-transparent text-6xl md:text-7xl xl:text-7xl tracking-[-2.16px] leading-tighter sm:leading-[72px]">
                <span className="font-semibold italic text-[#FFDD00] tracking-[-1.56px] leading-tighter sm:leading-[66px] text-4xl sm:text-5xl md:text-[66px]">
                  Premium
                </span>
                <span className="font-semibold italic text-[#DFE5F9] text-[48px] sm:text-[56px] md:text-[66px] tracking-[-1.31px] leading-[72.6px]">
                  {" "}
                </span>
                <span className="[font-family:'Satoshi_Variable-Bold',Helvetica] font-bold text-[#DFE5F9] text-[40px] sm:text-[72px] md:text-[76px] tracking-[-1.73px] leading-tighter sm:leading-[76px]">
                  Google
                  <br />
                  <div className="flex gap-2 items-center justify-center">
                  <span>Ads</span>
                    <img
                className="w-[44px] h-[44px] md:w-[74px] md:h-[74px]"
                alt="Decorative icon"
                src="/GoogleAssets/adsense.svg"
              /> <span>Accounts</span>
              </div>
                </span>
              </h1>
            
            </div>

            <p className="w-full max-w-[656px] [font-family:'Satoshi-Regular',Helvetica] font-normal text-dart-contente0e6fa text-base sm:text-lg text-center tracking-[-0.20px] leading-[30px] sm:leading-[33px]" data-aos="fade-up" data-aos-delay="200">
              We provide ready-to-use Google Ads accounts designed for agencies
              and growing brands that need stability, higher spend limits, and
              fast launch — without dealing with Google account issues.
            </p>
          </div>

          <Button className="group relative w-full max-w-full sm:max-w-[260px] h-[50px] bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 rounded-lg shadow-[4px_4px_0px_#FFFFFF] hover:shadow-none text-black transition-all duration-300 overflow-hidden" data-aos="fade-up" data-aos-delay="300">
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-lg tracking-[-0.90px] transition-transform duration-300 group-hover:-translate-y-full">
              Become A Partner
              <img src="/GoogleAssets/arrow.svg" className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45" />
            
            </span>
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-lg tracking-[-0.90px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              Scale Up Call
              <img src="/GoogleAssets/arrow.svg" className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </Button>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 xl:gap-8 w-full" data-aos="fade-up" data-aos-delay="400">
            {featureBadges.map((badge, index) => (
              <div key={index} className="inline-flex items-center gap-2">
                <img
                  className="w-[13.64px] h-[9.64px]"
                  alt="Feature icon"
                  src={badge.icon}
                />
                <span className="[font-family:'Outfit',Helvetica] font-normal text-[#FFFFFF] text-sm sm:text-base whitespace-nowrap">
                  {badge.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <img
          className="absolute bottom-[0px] left-[calc(50%+10px)] sm:left-[calc(50%+30px)] lg:left-[calc(50%+50px)] xl:left-[calc(50%+80px)] -translate-x-1/2 w-[620px] h-[200px] sm:h-auto sm:w-[720px] xl:w-[1262px]"
          alt="Dashboard preview"
          src="/GoogleAssets/stats.svg"
          
        />
      </div>
    </section>
  );
};
