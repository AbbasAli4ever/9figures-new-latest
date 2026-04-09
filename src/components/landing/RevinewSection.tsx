"use client";

import { motion, useAnimationControls, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

// startDigit = which digit is shown initially (before animation fires)
// endDigit   = which digit it scrolls up to
const RollingDigit = ({
  startDigit = 0,
  endDigit,
  inView,
}: {
  startDigit?: number;
  endDigit: number;
  inView: boolean;
}) => {
  const controls = useAnimationControls();

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    const run = async () => {
      while (!cancelled) {
        // Scroll up to endDigit
        await controls.start({
          y: `${-(endDigit * 10)}%`,
          transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
        });
        // Hold at endDigit
        await new Promise((r) => setTimeout(r, 2600));
        if (cancelled) break;
        // Snap back to startDigit instantly
        controls.set({ y: `${-(startDigit * 10)}%` });
        // Brief pause before next cycle
        await new Promise((r) => setTimeout(r, 450));
      }
    };

    run();
    return () => { cancelled = true; };
  }, [inView, startDigit, endDigit, controls]);

  return (
    <span className="digit-slot">
      <motion.span
        animate={controls}
        initial={{ y: `${-(startDigit * 10)}%` }}
        className="flex flex-col digit-track"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="digit-face">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
};

// Each animated stat declares which digits roll and from which start value
const stats = [
  {
    prefix: "7",
    rollingDigits: [{ start: 1, end: 9 }],
    suffix: "K+",
    label: "Daily Capacity",
    animated: true,
  },
  {
    prefix: "6",
    rollingDigits: [{ start: 1, end: 9 }],
    suffix: "M+",
    label: "Parcels Shipped",
    animated: true,
  },
  {
    prefix: "5",
    rollingDigits: [{ start: 0, end: 9 }, { start: 1, end: 9 }],
    suffix: "+",
    label: "Staff",
    animated: true,
  },
  {
    prefix: "39",
    rollingDigits: [],
    suffix: "K+",
    label: "SQM Warehouse",
    animated: false,
  },
] as const;

const borderClasses = [
  "border-r border-b border-white/10 lg:border-b-0",
  "border-b border-white/10 lg:border-b-0 lg:border-r",
  "border-r border-white/10",
  "",
];

const StatItem = ({
  stat,
  borderClass,
  delay,
}: {
  stat: (typeof stats)[number];
  borderClass: string;
  delay: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={`text-center p-6 ${borderClass}`}
    >
      <h3 className="text-[#EC4248] font-satoshi text-3xl sm:text-[44px] font-[500] leading-none">
        {stat.animated ? (
          <>
            {stat.prefix}
            {(stat.rollingDigits as readonly { start: number; end: number }[]).map((d, i) => (
              <RollingDigit
                key={i}
                startDigit={d.start}
                endDigit={d.end}
                inView={inView}
              />
            ))}
            {stat.suffix}
          </>
        ) : (
          `${stat.prefix}${stat.suffix}`
        )}
      </h3>
      <p className="text-[#ADADAD] text-[16px] font-[500] font-satoshi mt-2">
        {stat.label}
      </p>
    </motion.div>
  );
};

const RevinewSection = () => {
  return (
    <div className="w-full relative max-[540px]:overflow-hidden">
      <div className="max-[540px]:hidden absolute left-1/2 top-[19px] -translate-x-1/2 w-full max-w-[1129px] h-[152px] rounded-full bg-[rgba(236,66,72,0.40)] blur-[123px] pointer-events-none" />
      <div className="absolute max-[540px]:block hidden left-[15px] sm:left-[30px] top-[84px] w-[80%] sm:w-[329px] h-[80px] sm:h-[124px] bg-[#EC4248]/60 blur-[50px] sm:blur-[100px] overflow-hidden" />
      <section className="w-full relative py-[24px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1129px] mx-auto grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem
              key={stat.label}
              stat={stat}
              borderClass={borderClasses[i]}
              delay={i * 0.1}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default RevinewSection;
