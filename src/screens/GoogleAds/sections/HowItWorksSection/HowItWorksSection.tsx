import { Card, CardContent } from "../../../../components/ui/card";

const stepsData = [
  {
    number: "1",
    title: "Discovery",
    description:
      "You tell us what you plan to advertise and your business goals.",
    bgColor: "bg-headings",
    numberOpacity: "opacity-50",
    frameImage: "/GoogleAssets/frame-21-2.png",
    groupImage: "/GoogleAssets/group-6.png",
    groupLeft: "-right-8 sm:right-auto left-auto sm:left-[149px]",
    groupWidth: "w-[150px] sm:w-[285px]",
  },
  {
    number: "2",
    title: "Account Setup",
    description:
      "We assign and configure a suitable Google Ads account based on your needs.",
    bgColor: "bg-headings",
    numberOpacity: "opacity-50",
    frameImage: "/GoogleAssets/frame-21-2.png",
    groupImage: "/GoogleAssets/group-7.png",
    groupLeft: "-right-8 sm:right-auto left-auto sm:left-[149px]",
    groupWidth: "w-[150px] sm:w-[285px]",
  },
  {
    number: "3",
    title: "Go Live & Scale",
    description:
      "You run campaigns while we support account stability and compliance.",
    bgColor: "bg-headings",
    numberOpacity: "opacity-50",
    frameImage: "/GoogleAssets/frame-21-2.png",
    groupImage: "/GoogleAssets/group-10.png",
    groupImage2: "/GoogleAssets/group-9.png",
    groupLeft: "-right-8 sm:right-auto left-auto sm:left-[149px]",
    groupWidth: "w-[150px] sm:w-[285px]",
  },
];

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#0C112A]  py-16 px-4 sm:px-6 flex flex-col items-center gap-12 lg:px-10 xl:px-[100px] overflow-visible">
      {/* Top blur border */}
      <div className="hidden xl:block absolute -top-28 left-0 w-full h-[175px] rounded-[1564px] bg-[linear-gradient(180deg,#102146_0%,#171940_100%)] blur-[25px] z-20 pointer-events-none" />

      {/* Bottom blur border */}
      <div className="hidden xl:block absolute -bottom-16 left-0 w-full h-[121px] rounded-[2047px] bg-[#0C112A] blur-[35px] z-50 pointer-events-none" />

      <div className="hidden xl:block absolute left-[49px] bottom-[-161px] w-96 h-[1348px] rounded-[192px/674px] -rotate-90 blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)] pointer-events-none" />

      <div className="hidden xl:block absolute top-[calc(50.00%_-_398px)] left-[830px] w-[1149px] h-[800px] rounded-[574.5px/400px] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56] pointer-events-none" />

  <div className="flex flex-col  text-center items-center justify-center gap-4 relative self-stretch w-full" data-aos="fade-up">
         <h1 className="font-bold text-[#DFE5F9] text-[32px] sm:text-[40px] lg:text-[52px] xl:text-[66px] leading-[100%]">
          <span className="text-[#C5C8DA] text-[28px] sm:text-[36px]">
            From Intro to
          </span>
          <br className="block sm:hidden" />
          <span className="block">
           
            <span className="text-[#FFDD00] italic [font-family:'Playfair_Display',Helvetica]">Launch</span>
            {" "}in 24 Hours
          </span>
        </h1>
        
      </div>

      <div className="container mx-auto px-0 sm:px-6 max-w-[1240px] relative z-10 ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stepsData.map((step, index) => (
            <Card
              key={index}
              className={`group relative flex-1 ${step.bgColor} hover:bg-[#080951] rounded-xl overflow-hidden border-none shadow-[inset_0px_1px_0px_#ffffff40] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-xl before:[background:linear-gradient(180deg,rgba(255,255,255,0.5)_8%,rgba(153,153,153,0)_20%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none transition-all duration-300 hover:-translate-y-2`}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <CardContent className="flex flex-col items-start gap-6 px-6 sm:px-8 md:px-10 py-12 sm:py-16 relative">
                {index === 0 ? (
                  <img
                    className="absolute top-0 left-0 w-[392px] h-[229px]"
                    alt="Frame"
                    src={step.frameImage}
                  />
                ) : (
                  <div className="absolute top-[-154px] left-[-153px] w-[800px] sm:w-[840px] h-[337px] [background:url(/GoogleAssets/frame-21-2.png)_50%_50%_/_cover]" />
                )}

                <div
                  className={`relative self-stretch mt-[-1.00px] ${step.numberOpacity} group-hover:opacity-100 [font-family:'Outfit',Helvetica] font-semibold text-[#FFFFFF] text-[80px] sm:text-[110px] md:text-[150px] tracking-[-1.00px] leading-[1.1] transition-opacity duration-300`}
                >
                  {step.number}
                </div>

                <h3 className="relative self-stretch font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#FFFFFF] text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                  {step.title}
                </h3>

                <p className="relative self-stretch bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-50 font-p1 font-[number:var(--p1-font-weight)] text-transparent text-[length:var(--p1-font-size)] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                  {step.description}
                </p>

                <div className="absolute top-[calc(50.00%_-_1172px)] left-[calc(50.00%_-_473px)] w-[945px] h-[945px] bg-[#F3E7DC] rounded-[472.63px] border-[45.26px] border-solid border-[#155DFC] blur-[98.4px]" />

                <img
                  className={`absolute -top-8 sm:-top-14 ${step.groupLeft} ${step.groupWidth} h-[150px] sm:h-[285px]`}
                  alt="Group"
                  src={step.groupImage}
                />

                {step.groupImage2 && (
                  <img
                    className={`absolute top-0 ${step.groupLeft} ${step.groupWidth} h-[285px]`}
                    alt="Group"
                    src={step.groupImage2}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};