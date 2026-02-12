import { Card, CardContent } from "../../../../components/ui/card";

const benefitsData = [
  {
    title: "Faster Launch",
    description: "No waiting weeks for approvals.",
    bgColor: "bg-[#823BE7]",
    titleColor: "text-[#FFFFFF]",
    descriptionColor: "text-[#FBFAF2]",
    icon: "/GoogleAssets/icon.svg",
  },
  {
    title: "Higher Spending Capacity",
    description: "Scale campaigns without limits holding you back.",
    bgColor: "bg-[#F0FB88]",
    titleColor: "text-[#2C3101]",
    descriptionColor: "text-black opacity-80",
    icon: "/GoogleAssets/icon-11.svg",
  },
  {
    title: "Reduced Risk",
    description: "Lower chance of bans and restrictions.",
    bgColor: "bg-[#4187FB]",
    titleColor: "text-[#FFFFFF]",
    descriptionColor: "text-[#FBFAF2]",
    icon: "/GoogleAssets/icon-4.svg",
  },
  {
    title: "Less Stress",
    description: "We handle account-side compliance and issues.",
    bgColor: "bg-[#FD8140]",
    titleColor: "text-black",
    descriptionColor: "text-black",
    icon: "/GoogleAssets/icon-10.svg",
  },
];

export const BusinessStartGuideSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center max-w-[1440px] mx-auto gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 xl:py-[150px] relative">
      <h2 className="w-full max-w-[640px] text-center text-[36px] sm:text-[44px] lg:text-[54px] xl:text-[66px] font-bold tracking-[-0.5px] leading-[1.1] text-transparent bg-gradient-to-r from-white via-[#AFBEFA] to-[#AFBEFA] bg-clip-text" data-aos="fade-up">
        Key Benefits
      </h2>

      <div className="flex flex-col gap-6 w-full sm:flex-row justify-center items-center lg:gap-8">
        {benefitsData.map((benefit, index) => (
          <Card
            key={index}
            className={`w-full h-[150px] sm:h-[380px] sm:w-[320px] max-w-full sm:max-w-[320px] ${benefit.bgColor} rounded-2xl border-0 shadow-[0px_15px_40px_rgba(0,0,0,0.35)]`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <CardContent className="flex flex-row sm:flex-col items-center justify-between px-5 py-6 h-full">
              <div className="flex flex-col items-start gap-3 w-full">
                <h3
                  className={`[font-family:'Outfit',Helvetica] font-semibold ${benefit.titleColor} text-[22px] sm:text-[32px] tracking-[-1px] leading-tight sm:leading-8`}
                >
                  {benefit.title}
                </h3>

                <p
                  className={`[font-family:'Inter',Helvetica] font-normal ${benefit.descriptionColor} text-sm sm:text-[17px] leading-[18px] sm:leading-[26px]`}
                >
                  {benefit.description}
                </p>
              </div>

              <img
                className="w-full max-w-[74.167px] sm:max-w-[200px] h-auto"
                alt={`${benefit.title} icon`}
                src={benefit.icon}
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};