import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const avatarLetters = ["A", "B", "C", "D"];

const benefitCards = [
  {
    icon: "/TiktokAssets/container.svg",
    title: "Whitelisted Status",
    description:
      "No more 'Account Suspended' notifications. Our accounts are pre-approved and high-trust.",
    badgeText: "99.8% Uptime Guarantee",
    badgeColor: "text-[#51a2ff]",
  },
  {
    icon: "/TiktokAssets/container-1.svg",
    title: "Unlimited Spending",
    description:
      "Scale from $0 to $50k+ daily without hitting artificial plateaus.",
    badgeText: "No Daily Caps",
    badgeColor: "text-[#c27aff]",
  },
  {
    icon: "/TiktokAssets/container-6.svg",
    title: "Global Targeting",
    description:
      "Reach any market in the world, including the US, UK, and EU, from a single dashboard.",
    badgeText: "195+ Countries",
    badgeColor: "text-[#fbaac1]",
  },
  {
    icon: "/TiktokAssets/container-2.svg",
    title: "0% Top-up Fees",
    description:
      "Keep your margins high. We charge a flat monthly fee, not a percentage of your hard-earned profit.",
    badgeText: "Flat Rate Only",
    badgeColor: "text-[#05df72]",
  },
];

export const BenefitsHighlightSection = (): JSX.Element => {
  return (
    <section className="max-w-[1440px] mx-auto flex flex-col w-full items-start gap-8 md:gap-10 lg:gap-12 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[100px] py-12 sm:py-16 md:py-20 lg:py-28 xl:py-[150px] relative">
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between w-full gap-6 lg:gap-8">
        <div className="flex flex-col max-w-full lg:max-w-[702px] items-start gap-3 md:gap-4">
          <header className="flex flex-col items-start gap-3 md:gap-4 w-full">
            <h2 className="[font-family:'Outfit',Helvetica] font-normal text-[32px] sm:text-[40px] md:text-[50px] lg:text-[58px] xl:text-[66px] tracking-[0] leading-[1.1]">
              <span className="font-bold text-[#ffffff]">
                Everything You Need to
                <br />
              </span>
              <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#ffdd00]">
                Dominate
              </span>
              <span className="font-bold text-[#ffffff]"> TikTok</span>
            </h2>
          </header>

          <p className="font-p2 font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
            We handle the technical headaches so you can focus on
            <br className="hidden sm:block" />
            what matters: scaling your business.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 bg-[#51a2ff] rounded-full px-4 sm:px-6 py-2 sm:py-3 h-auto sm:h-[57.6px] w-full lg:w-auto">
          <div className="flex -space-x-2">
            {avatarLetters.map((letter, index) => (
              <Avatar
                key={`avatar-${index}`}
                className="w-7 h-7 sm:w-8 sm:h-8 border-[1.6px] border-[#51a2ff] bg-[#dadada]"
              >
                <AvatarFallback className="bg-[#dadada] text-[#51a2ff] [font-family:'Arial-Bold',Helvetica] font-bold text-xs">
                  {letter}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>

          <div className="flex items-center gap-1 flex-wrap sm:flex-nowrap">
            <span className="[font-family:'Outfit',Helvetica] font-bold text-headings text-xs sm:text-sm whitespace-nowrap">
              500+
            </span>
            <span className="[font-family:'Outfit',Helvetica] font-normal text-headings text-xs sm:text-sm">
              agencies trust us with their ad spend
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 w-full">
        {benefitCards.map((card, index) => (
          <Card
            key={`benefit-${index}`}
            className="border-0 bg-[linear-gradient(135deg,rgba(22,48,90,0.5)_0%,rgba(15,23,43,1)_100%)] rounded-2xl"
          >
            <CardContent className="flex flex-col gap-3 sm:gap-8 h-full justify-between p-5 sm:p-6">
              <img className="w-12 h-12 sm:w-14 sm:h-14" alt={card.title} src={card.icon} />

              <div className="flex flex-col gap-2">
                <h3 className="font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#ffffff] text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                  {card.title}
                </h3>

                <p className="font-p3 font-[number:var(--p3-font-weight)] text-[#99a1ae] text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                  {card.description}
                </p>
              </div>

              <Badge
                variant="secondary"
                className="w-fit bg-[#ffffff0d] rounded-full px-3 sm:px-4 py-1.5 h-[29px] flex items-center gap-2 hover:bg-[#ffffff0d]"
              >
                <img className="w-4 h-4" alt="Icon" src="/TiktokAssets/icon-4.svg" />
                <span
                  className={`[font-family:'Outfit',Helvetica] font-medium text-xs sm:text-sm ${card.badgeColor}`}
                >
                  {card.badgeText}
                </span>
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
