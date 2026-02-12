import { CheckIcon, XIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";

const comparisonData = [
   {
    feature: "Spending Limit",
    nineFigure: "Unlimited",
    others: "$50 - $1,000 / day",
  },
  {
    feature: "Ban Risk",
    nineFigure: "Ultra-Low (Whitelisted)",
    others: "High (Automated Bots)",
  },
  {
    feature: "Support",
    nineFigure: "1-on-1 Dedicated Manager",
    others: "Generic Ticket System",
  },
  {
    feature: "Targeting",
    nineFigure: "Worldwide (Unrestricted)",
    others: "Region-Locked",
  },
  {
    feature: "Appeal Speed",
    nineFigure: "Instant / Direct to TikTok",
    others: "3–7 Business Days",
  },
];

export const FeaturesOverviewSection = (): JSX.Element => {
  return (
    <section className="max-w-[1440px] mx-auto flex flex-col w-full items-center gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 xl:py-[150px]">
      <h1 className="font-bold text-[#DFE5F9] text-center text-[32px] sm:text-[40px] lg:text-[52px] xl:text-[66px] leading-[100%]">
          <span>
            Why{" "}
          </span>
          
          <span>
           
            <span className="text-[#FFDD00] italic [font-family:'Playfair_Display',Helvetica]">9-Figures</span>
            <br className="hidden sm:block" />
            {" "}in 24 Hours
          </span>
        </h1>
      <div className="flex flex-col items-center w-full max-w-[1240px] rounded-2xl overflow-hidden">
         
        <div className="w-full overflow-x-auto">
          <Table className="min-w-[640px]">
            <TableHeader className="[&_tr]:border-0">
              <TableRow className="bg-headings border-0 hover:bg-headings">
              <TableHead className="h-[72px] p-6 w-1/3 font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#FFFFFF] text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                Feature
              </TableHead>
              <TableHead className="h-[72px] p-6 w-1/3 font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#FFFFFF] text-[length:var(--h4-CARD-font-size)] text-start tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                9-Figure
              </TableHead>
              <TableHead className="h-[72px] p-6 w-1/3 font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-[#FFFFFF] text-[length:var(--h4-CARD-font-size)] text-start tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)]">
                &nbsp;&nbsp;Others
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comparisonData.map((row, index) => (
              <TableRow
                key={index}
                className="bg-[#ffffff1a] border-b border-black hover:bg-[#ffffff1a]"
               
              >
                <TableCell className="p-6">
                  <div className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-[number:var(--p1-font-weight)] text-transparent text-[20px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] whitespace-nowrap font-p1 [font-style:var(--p1-font-style)]">
                    {row.feature}
                  </div>
                </TableCell>
                <TableCell className="p-6 border-l-[1px] border-solid border-black">
                  <div className="flex items-center gap-2.5">
                   <img src="/GoogleAssets/greentick.svg" alt="check" className="w-[22px] h-[22px] flex-shrink-0" />
                    <div className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-[number:var(--p1-font-weight)] text-transparent text-[20px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] whitespace-nowrap font-p1 [font-style:var(--p1-font-style)]">
                      {row.nineFigure}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="p-6 border-l-[1px] border-solid border-black">
                  <div className="flex items-center gap-2.5">
                     <img src="/GoogleAssets/redcross.svg" alt="check" className="w-[22px] h-[22px] flex-shrink-0" />
                    <div className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-[number:var(--p1-font-weight)] text-transparent text-[20px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] whitespace-nowrap font-p1 [font-style:var(--p1-font-style)]">
                      {row.others}
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};