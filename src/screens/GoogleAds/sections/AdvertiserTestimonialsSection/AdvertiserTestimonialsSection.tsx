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
    feature: "Account Stability",
    nineFigure: "High",
    others: "Unstable",
  },
  {
    feature: "Spend Scalability",
    nineFigure: "Yes",
    others: "Limited",
  },
  {
    feature: "Compliance Support",
    nineFigure: "Managed",
    others: "Self-handled",
  },
  {
    feature: "Setup Time",
    nineFigure: "24-48 hrs",
    others: "Days or Weeks",
  },
  {
    feature: "Dedicated Support",
    nineFigure: "Yes",
    others: "No",
  },
];

export const AdvertiserTestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 xl:py-[150px]">
      <div className="flex flex-col items-center gap-8 relative w-full">
          <header className="flex flex-col items-center gap-4 relative w-full" data-aos="fade-up">
            <h2 className="relative w-full [font-family:'Outfit',Helvetica] font-normal text-dart-contentc5c8da text-[32px] sm:text-[66px] text-center tracking-[0] leading-[32px] sm:leading-[66px]">
              <span className="font-bold text-[#C4C7D9] leading-[32px] sm:leading-[72.6px]">
                Why  
              </span>
              <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#FFDD00] leading-[32px] sm:leading-[72.6px]">
                {" "}9-Figure<br />
              </span>
              <span className="font-bold text-[#C4C7D9] leading-[32px] sm:leading-[72.6px]">
                {" "}
                Over Others
              </span>
            </h2>
          </header>
        </div>
      <div className="flex flex-col items-start w-full max-w-[1240px] rounded-2xl overflow-hidden" data-aos="fade-up">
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