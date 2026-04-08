import { HeroValuePropositionSection } from "./sections/HeroValuePropositionSection/HeroValuePropositionSection";
import { PerformanceNarrativeSection } from "./sections/PerformanceNarrativeSection/PerformanceNarrativeSection";
import { SelectiveIntakeSection } from "./sections/SelectiveIntakeSection/SelectiveIntakeSection";

export const SalesPage = (): JSX.Element => {
  return (
    <div className="bg-[#16161f] w-full overflow-x-hidden relative flex flex-col pt-20">
      {/* Background mask image positioned behind hero section */}
      <img
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-[768px] pointer-events-none"
        alt="Mask group"
        src="/SalesAssets/bg.svg"
      />

      {/* Hero section */}
      <HeroValuePropositionSection />

      {/* Performance narrative section */}
      <PerformanceNarrativeSection />

      {/* Selective intake section */}
      <SelectiveIntakeSection />
    </div>
  );
};
