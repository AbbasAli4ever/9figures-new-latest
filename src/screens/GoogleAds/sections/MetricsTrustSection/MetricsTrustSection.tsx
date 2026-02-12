import { Card, CardContent } from "../../../../components/ui/card";

const metricsData = [
  {
    value: "14",
    suffix: "+",
    label: "Satisfied Partners",
    hasAnimation: true,
    firstDigitOptions: ["1", "2", "3", "4", "56", "7", "8", "9"],
    secondDigitOptions: ["4", "56", "7", "8"],
  },
  {
    value: "24/7",
    suffix: "",
    label: "Support Availability",
    hasAnimation: false,
  },
  {
    value: "14M",
    suffix: "+",
    label: "Managed Adspend",
    hasAnimation: true,
    firstDigitOptions: ["1", "2", "3", "4", "56", "7", "8", "9"],
    secondDigitOptions: ["4", "56", "7", "8"],
  },
  {
    value: "9",
    suffix: "+",
    label: "Years Of Experience",
    hasAnimation: true,
    firstDigitOptions: ["1", "2", "3", "4", "56", "7", "8", "9"],
  },
];

export const MetricsTrustSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 xl:py-[150px] relative z-10">
      <div className="flex flex-col items-center gap-4 w-full text-center" data-aos="fade-up">
        <h1 className="font-bold text-[#DFE5F9] text-[32px] sm:text-[40px] lg:text-[52px] xl:text-[66px] leading-[100%]">
          <span className="text-[#C5C8DA] text-[28px] sm:text-[36px]">
            We Exist to Make.
          </span>
          <br className="block sm:hidden" />
          <span className="block">
            Your Metrics{" "}
            <span className="text-[#FFDD00] italic [font-family:'Playfair_Display',Helvetica]">Vroom</span>
          </span>
        </h1>
        <p className="max-w-[700px] text-[16px] sm:text-[18px] text-[#fffefe99] leading-[28px] tracking-[-0.2px]">
          Everything else is pretty much background noise
        </p>
      </div>

      <div className="flex flex-col gap-6 w-full md:flex-row md:flex-wrap md:justify-center lg:gap-8">
        {metricsData.map((metric, index) => (
          <Card
            key={index}
            className="shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] flex-1 min-w-[200px] md:min-w-[220px] rounded-[30px] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)] border-0"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <CardContent className="flex flex-col items-start gap-2 p-6 sm:p-8">
              <div className="inline-flex items-center">
                {metric.hasAnimation && metric.value !== "9" ? (
                  <>
                    <div className="inline-flex items-center">
                      <div className="relative w-9 h-[52px] overflow-hidden">
                        <div className="inline-flex flex-col items-start gap-3">
                          {metric.firstDigitOptions?.map((digit, idx) => (
                            <div
                              key={idx}
                              className={`relative w-9 ${idx === 0 ? "mt-[-1.00px]" : ""} [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] text-center tracking-[0] leading-[52px]`}
                            >
                              {digit}
                            </div>
                          ))}
                        </div>
                      </div>

                      {metric.secondDigitOptions && (
                        <div className="relative w-9 h-[52px] overflow-hidden">
                          <div className="inline-flex flex-col items-start gap-3">
                            {metric.secondDigitOptions.map((digit, idx) => (
                              <div
                                key={idx}
                                className={`relative w-9 ${idx === 0 ? "mt-[-1.00px]" : ""} [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] text-center tracking-[0] leading-[52px]`}
                              >
                                {digit}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {metric.value === "14M" && (
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                        M
                      </div>
                    )}

                    <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                      {metric.suffix}
                    </div>
                  </>
                ) : metric.hasAnimation && metric.value === "9" ? (
                  <>
                    <div className="inline-flex items-center">
                      <div className="relative w-9 h-[52px] overflow-hidden">
                        <div className="inline-flex flex-col items-start gap-3">
                          {metric.firstDigitOptions?.map((digit, idx) => (
                            <div
                              key={idx}
                              className={`relative w-9 ${idx === 0 ? "mt-[-1.00px]" : ""} [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] text-center tracking-[0] leading-[52px]`}
                            >
                              {digit}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                      {metric.suffix}
                    </div>
                  </>
                ) : (
                  <>
                    {metric.value.split("").map((char, idx) => (
                      <div
                        key={idx}
                        className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap"
                      >
                        {char}
                      </div>
                    ))}
                  </>
                )}
              </div>

              <div
                className={`${metric.label === "Years Of Experience" ? "relative w-fit" : "relative self-stretch"} [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base tracking-[0] leading-[19.2px] ${metric.label === "Years Of Experience" ? "whitespace-nowrap" : ""}`}
              >
                {metric.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};