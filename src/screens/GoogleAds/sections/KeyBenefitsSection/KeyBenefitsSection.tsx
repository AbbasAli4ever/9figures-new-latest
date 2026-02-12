import { Card, CardContent } from "../../../../components/ui/card";

const challengesData = [
  {
    text: "New Google Ads accounts get restricted or suspended",
    icon: "/GoogleAssets/icon1.svg",
  },
  {
    text: "Policy violations shut down campaigns without warning",
    icon: "/GoogleAssets/icon2.svg",
  },
  {
    text: "Spending limits block scaling",
    icon: "/GoogleAssets/icon3.svg",
  },
  {
    text: "One banned account can kill client trust",
    icon: "/GoogleAssets/icon4.svg",
  },
];

const solutionsData = [
  {
    text: "Established Google Ads accounts",
  },
  {
    text: "Clean compliance history",
  },
  {
    text: "Higher trust and spending potential",
  },
  {
    text: "Managed setup and support",
  },
  {
    text: "Faster campaign launch",
  },
];

export const KeyBenefitsSection = (): JSX.Element => {
  return (
    <section className="max-w-[1440px] mx-auto flex flex-col w-full items-start gap-10 px-4 py-10 sm:gap-11 sm:px-6 sm:py-12 lg:gap-12 lg:px-8 lg:py-14 relative xl:px-[100px] xl:py-[150px]">
      <div className="flex flex-col text-center items-center justify-center gap-4 relative self-stretch w-full" data-aos="fade-up">
         <h1 className="font-bold text-[#DFE5F9] text-[32px] sm:text-[40px] lg:text-[52px] xl:text-[66px] leading-[100%]">
          <span className="text-[#C5C8DA] text-[24px] sm:text-[36px]">
            Stop Fighting the Platform.
          </span>
          <br className="block sm:hidden" />
          <span className="block">
            Start{" "}
            <span className="text-[#FFDD00] italic [font-family:'Playfair_Display',Helvetica]">Scaling</span>
            {" "}Your Business
          </span>
        </h1>
        <p className="relative max-w-[682px] font-p2 font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[15px] sm:text-[length:var(--p2-font-size)] text-center tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
          The Bridge Between Ad Account Bans and Uninterrupted Growth
        </p>
      </div>

      <div className="relative self-stretch w-full flex flex-col gap-6 items-stretch xl:flex-row xl:gap-8">
        <Card className="flex-1 w-full bg-transparent sm:bg-[#0606294c] rounded-[20px] border-0" data-aos="fade-up" data-aos-delay="100">
          <CardContent className="flex flex-col items-start gap-6 p-0 sm:p-6 h-full">
            <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
              <h2 className="relative [font-family:'Outfit',Helvetica] font-normal text-transparent text-[36.2px] tracking-[0] leading-[39.8px]">
                <span className="font-semibold text-[#ffffff]">
                  The
                  <br />
                </span>
                <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#ff6067]">
                  Challenges
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 relative flex-1 self-stretch w-full">
              {challengesData.map((challenge, index) => (
                <div
                  key={`challenge-${index}`}
                  className="flex items-center gap-2 p-4 relative flex-1 self-stretch w-full bg-[#0e1c3d] rounded-lg border border-solid border-[#ff9e9e] shadow-[0px_4px_4px_#00000040]"
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 50}
                >
                  <img
                    src={challenge.icon}
                    alt="Challenge icon"
                    className="w-[22px] h-[22px] flex-shrink-0"
                  />
                  <p className="relative flex items-center justify-start flex-1 [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-[26.8px]">
                    {challenge.text}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1 w-full bg-transparent sm:bg-[#0606294c] rounded-[20px] border-0 shadow-none sm:shadow-[-23px_17px_62px_#00a8f00d,-90px_68px_113px_#00a8f00a,-203px_152px_152px_#00a8f008,-361px_270px_180px_#00a8f003,-564px_422px_197px_transparent]" data-aos="fade-up" data-aos-delay="100">
          <CardContent className="flex flex-col items-start gap-6 p-0 sm:p-6 h-full">
            <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
              <h2 className="relative [font-family:'Outfit',Helvetica] font-normal text-transparent text-[36.2px] tracking-[0] leading-[39.8px]">
                <span className="font-semibold text-[#ffffff]">
                  The
                  <br />
                </span>
                <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#00a63e]">
                  Solution
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 relative self-stretch w-full">
              {solutionsData.map((solution, index) => (
                <div
                  key={`solution-${index}`}
                  className="flex items-center gap-2 p-4 relative self-stretch w-full bg-[#0e1c3d] rounded-lg border border-solid border-[#00a63e]"
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 50}
                >
                  <img
                    src="/GoogleAssets/greentick.svg"
                    alt="Green check"
                    className="w-[22px] h-[22px] flex-shrink-0"
                  />
                  <p className="relative flex items-center justify-start flex-1 [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-[26.8px]">
                    {solution.text}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
