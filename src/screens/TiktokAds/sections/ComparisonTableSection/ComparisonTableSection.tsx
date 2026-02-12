import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  "3 Meta Agency Accounts",
  "Unlimited daily spend",
  "Priority support (<15min response)",
  "Advanced analytics & insights",
  "Free account replacement",
  "Dedicated account manager",
  "Slack/WhatsApp integration",
];

export const ComparisonTableSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 xl:py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[113px] left-[-363px] w-[876px] h-[876px] bg-[#9810fa1a] rounded-full blur-[94.83px] opacity-50" />
        <div className="absolute top-[443px] right-0 w-[805px] h-[705px] bg-[#2062ba] rounded-full blur-[443.05px] opacity-40" />
      </div>

      <div className="relative container mx-auto max-w-[976px] px-4 sm:px-6 md:px-8">
        <div className="flex flex-col items-center gap-8 sm:gap-10 md:gap-12 xl:gap-[55px]">
          <header className="flex flex-col items-center gap-6 sm:gap-8 md:gap-10 xl:gap-12 w-full">
            <div className="flex flex-col items-center gap-3 sm:gap-4 max-w-full sm:max-w-[600px] md:max-w-[707px] px-4">
               <h1 className="font-bold text-center text-[#DFE5F9] text-[32px] sm:text-[40px] lg:text-[52px] xl:text-[66px] leading-[100%]">
          <span>
            Simple
          </span>
          <br className="block sm:hidden" />
          <span className="block">

            <span className="text-[#FFDD00] italic [font-family:'Playfair_Display',Helvetica]">Transparent</span>
            {" "}Pricing
          </span>
        </h1>
              <p className="font-p2 font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[length:var(--p2-font-size)] text-center tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
                One plan. Everything included.
                <br className="hidden sm:block" />
                No hidden fees or percentage cuts.
              </p>
            </div>
          </header>

          <Card className="relative w-full lg:max-w-[894px] rounded-xl sm:rounded-2xl border-[0.8px] border-[#2062ba] shadow-[0px_25px_50px_-12px_#8192e21a] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]">
            <Badge className="absolute top-[-22px] left-4 sm:left-8 bg-[#fdc700] text-black hover:bg-[#fdc700] rounded-full px-2 sm:px-2.5 py-2 sm:py-2.5">
              <span className="[font-family:'Outfit',Helvetica] font-bold text-xs sm:text-sm tracking-[0] leading-5">
                MOST POPULAR
              </span>
            </Badge>

            <CardContent className="p-8 sm:p-8 md:p-10 lg:p-12 xl:p-14">
              <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-6 xl:gap-6">
                <div className="flex flex-col items-start gap-4 sm:gap-5 flex-1 w-full">
                  <img
                    className="w-12 h-12 sm:w-[50px] sm:h-[50px] xl:w-[58.8px] xl:h-[58.8px]"
                    alt="Pricing section"
                    src="/TiktokAssets/pricingsection.svg"
                  />

                  <div className="flex flex-col items-start gap-2 w-full">
                    <h3 className="[font-family:'Outfit',Helvetica] font-bold text-[#ffffff] text-xl sm:text-2xl tracking-[0] leading-6">
                      Pro
                    </h3>
                    <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#90a1b8] text-sm sm:text-base tracking-[0] leading-4">
                      For scaling brands and agencies
                    </p>
                  </div>

                  <div className="inline-flex items-end gap-1">
                    <span className="[font-family:'Outfit',Helvetica] font-bold text-[#ffffff] text-4xl sm:text-5xl tracking-[0] leading-[48px]">
                      $999
                    </span>
                    <span className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#90a1b8] text-base sm:text-lg tracking-[0] leading-7">
                      /month
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-2 flex-1 w-full">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 sm:gap-[13px] w-full"
                    >
                      <CheckIcon className="w-5 h-5 sm:w-[21px] sm:h-[21px] text-[#cad5e2] flex-shrink-0 mt-0.5" />
                      <span className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#cad5e2] text-sm sm:text-base tracking-[0] leading-6">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

               <Button
            className="group relative w-full sm:max-w-[260px] mt-6 lg:mt-6 h-[50px] bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 rounded-lg shadow-[4px_4px_0px_#FFFFFF] hover:shadow-none text-black transition-all duration-300 overflow-hidden"

          >
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-base sm:text-lg tracking-[-0.90px] transition-transform duration-300 group-hover:-translate-y-full">
              Become A Partner
              <img
                src="/GoogleAssets/arrow.svg"
                className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
            <span className="absolute inset-0 flex items-center justify-center [font-family:'Figtree',Helvetica] font-medium text-base sm:text-lg tracking-[-0.90px] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              Scale Up Call
              <img
                src="/GoogleAssets/arrow.svg"
                className="w-3 h-3 ml-3 transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </Button>
            </CardContent>
          </Card>

          <div className="inline-flex items-center gap-2 flex-wrap justify-center px-4">
            <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#90a1b8] text-sm sm:text-base text-center tracking-[0] leading-4">
              All plans include
            </span>
            <span className="[font-family:'Arial-Bold',Helvetica] font-bold text-[#ffffff] text-sm sm:text-base text-center tracking-[0] leading-4">
              $0 spend fees
            </span>
            <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#90a1b8] text-sm sm:text-base text-center tracking-[0] leading-4">
              and
            </span>
            <span className="[font-family:'Arial-Bold',Helvetica] font-bold text-[#ffffff] text-sm sm:text-base text-center tracking-[0] leading-4">
              24/7 account monitoring
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
