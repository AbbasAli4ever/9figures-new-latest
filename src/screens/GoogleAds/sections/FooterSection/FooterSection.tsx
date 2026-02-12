import { ArrowUpIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const companyLinks = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Career",
  "content-marketing",
];

const socialLinks = [
  { name: "Facebook", icon: "/GoogleAssets/phone-3.svg" },
  { name: "Instagram", icon: "/GoogleAssets/phone-4.svg" },
  { name: "Tiktok", icon: "/GoogleAssets/phone-5.svg" },
  { name: "Youtube", icon: "/GoogleAssets/phone-2.svg" },
  { name: "Linkedin", icon: "/GoogleAssets/phone-1.svg" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full flex flex-col">
      <section
        className="flex flex-col w-full items-center gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-[50px] relative"
        style={{
          background: `url('/ellipse-1.png') center/cover no-repeat, linear-gradient(to bottom, transparent 80%, rgba(121, 81, 228, 0.8) 140%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="relative flex flex-col w-full max-w-[1100px] mx-auto items-center px-6 sm:px-8 lg:px-12 py-10 sm:py-16 bg-headings rounded-[16px] overflow-hidden border border-[#545454] sm:border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[16px] before:[background:linear-gradient(160deg,rgba(153,153,153,0)_50%,rgba(153,153,153,0)_100%),url('/path/to/your/ellipse-1.png')] before:[background-size:cover] before:[background-position:center] before:[background-repeat:no-repeat] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" data-aos="fade-up">
          <div className="hidden xl:block absolute top-[533px] left-[calc(50%_-_720px)] w-[1440px] h-[1457px] pointer-events-none">
            <div className="absolute top-0 left-[calc(50%_-_720px)] w-[1440px] h-[1457px] flex justify-center opacity-20">
              <img
                className="mt-[-16.9px] w-[1240px] h-[25.57px]"
                alt="Background pattern"
                src="/1.svg"
              />
            </div>

            <div className="absolute top-14 left-[calc(50%_-_510px)] w-[1019px] h-[1019px] opacity-20 bg-[url(/2.svg)] bg-[100%_100%]" />
          </div>

          <div className="flex flex-col w-full max-w-[960px] items-center justify-center gap-4 lg:gap-6 relative z-10">
            <div className="flex flex-col items-center justify-center gap-4 lg:gap-6 relative self-stretch w-full" data-aos="fade-up" data-aos-delay="100">
              <h2 className="[font-family:'Outfit',Helvetica] font-bold text-dart-contente0e6fa text-[22px] sm:text-[28px] md:text-[42px] lg:text-[52px] xl:text-[66px] text-center tracking-[-0.66px] leading-[1.1]">
                <span className="text-[#DFE5F9] tracking-[-0.44px]">
                  Ready to Scale Google Ads
                </span>
                <span className="text-[#DFE5F9] tracking-[-0.44px]">
                  {" "}Without Account Problems?
                </span>
              </h2>

              <p className="self-stretch [font-family:'Outfit',Helvetica] font-normal text-dart-contentc5c8da text-[16px] lg:text-xl text-center tracking-[-1.00px] leading-[29.8px]">
                Let 9-Figure handle the infrastructure.
                <br />
                You focus on performance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full" data-aos="fade-up" data-aos-delay="200">
              <Button
                variant="outline"
                className="px-8 py-5 rounded-[32px] border border-solid bg-[#FFDD00] border-[#DFE5F9] inline-flex items-center justify-center gap-3 w-full sm:w-[289px] h-[60px]"
              >
                <span className="[font-family:'Outfit',Helvetica] text-black font-medium text-[18px] tracking-[0] leading-[normal]">
                  Book Your Growth Call
                </span>
                <img alt="" src="/GoogleAssets/arrow.svg" className="w-4 h-4 text-black relative top-0 transition-all duration-300 ease-out group-hover:-top-1 animate-[rotate-swing_1s_ease-in-out_infinite]" />
              </Button>

              <Button
                variant="outline"
                className="px-8 py-5 rounded-[32px] border border-solid border-[#DFE5F9] bg-[#060629] w-full sm:w-[289px] h-[60px]"
              >
                <span className="[font-family:'Outfit',Helvetica] font-medium text-[18px] text-white tracking-[0] leading-[normal]">
                  Get Started
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>


    </footer>
  );
};