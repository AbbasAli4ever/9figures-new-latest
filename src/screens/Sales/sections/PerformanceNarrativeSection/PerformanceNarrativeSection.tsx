"use client";

import { useRef, useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/all";

gsap.registerPlugin(Draggable);

/* ─── Data ─────────────────────────────────────────────────── */

const silentKillers = [
  {
    icon: <img src="/SalesAssets/decrease.svg" alt="logo" />,
    title: "Creative fatigue is eating your margins",
    body: "Your agency ships 5 creatives a month. We ship 50. By the time they \"iterate,\" your CPAs have already spiked and you've lost the window. Speed isn't a nice-to-have — it's the entire game.",
  },
  {
    icon: <img src="/SalesAssets/marketing.svg" alt="logo" />,
    title: "Your marketing team doesn't talk to each other",
    body: "Your media buyer blames creative. Creative blames the offer. Nobody owns the funnel end-to-end. You're paying 3 vendors to point fingers at each other while your nCAC climbs.",
  },
  {
    icon: <img src="/SalesAssets/dash.svg" alt="logo" />,
    title: "Dashboards instead of decisions",
    body: 'Your weekly report is 14 slides of vanity metrics. ROAS looks "fine." But your bank account tells a different story. You don\'t need more data — you need someone who acts on it in real time.',
  },
  {
    icon: <img src="/SalesAssets/growth.svg" alt="logo" />,
    title: (
      <>
        You&apos;re scaling spend,
        <br />
        not profit
      </>
    ),
    body: "Revenue goes up 40%. Ad spend goes up 70%. That's not growth — that's a more expensive way to break even. The agency celebrates. You eat the loss.",
  },
];

const systemSteps = [
  {
    num: "01",
    title: "Deep Market Autopsy",
    body: "Before we touch a single ad, we tear apart your customer data, competitor positioning, product economics, and historical creative performance. We find the gap between where you are and where the market will let you go.",
    badge: "WEEK 1",
  },
  {
    num: "02",
    title: "Full-Stack Creative Engine",
    body: "Scripts, UGC, static, video, landing pages — all produced in-house with a 72-hour turnaround. Our media buyers and creative team sit in the same room. When a hook works, we scale it the same day. When it dies, we replace it before your CPA notices.",
    badge: "72-HOUR CYCLES",
  },
  {
    num: "03",
    title: "Unified Media Buying",
    body: "Meta, Google, TikTok — managed by buyers who've personally deployed $700K/day. Not juniors following a playbook. Senior operators who've seen what happens at every spend level and know how to navigate the inflection points that kill most brands.",
    badge: "MULTI-PLATFORM",
  },
  {
    num: "04",
    title: "Retention Architecture",
    body: "Email flows, SMS campaigns, lifecycle segmentation — all designed to extract maximum LTV from the traffic we're already paying for. Most agencies ignore post-click. We treat it as the profit center it is.",
    badge: "EMAIL + SMS",
  },
  {
    num: "05",
    title: "Dedicated CMO Layer",
    body: "You don't get an account manager reading from a script. You get a strategic partner who owns your P&L like it's theirs. Weekly war rooms. Real-time Slack access. Someone who connects the dots between creative, media, email, and offer — because nobody else will.",
    badge: "YOUR GROWTH PARTNER",
  },
];

const serviceCards = [
  {
    icon: <img src="/SalesAssets/ins.svg" alt="logo" />,
    title: "Paid Media",
    body: "Meta, Google, TikTok. Multi-channel acquisition managed by senior buyers who've scaled accounts from $5K/day to $700K/day.",
  },
  {
    icon: <img src="/SalesAssets/vid.svg" alt="logo" />,
    title: "Creative Production",
    body: "UGC, static, video, motion graphics. Scripted, shot, edited, and iterated in-house. 72-hour cycles. Zero bottlenecks.",
  },
  {
    icon: <img src="/SalesAssets/mail.svg" alt="logo" />,
    title: "Email & SMS",
    body: "Flows, campaigns, segmentation, design. Turning existing traffic into repeat revenue without spending another dollar on ads.",
  },
  {
    icon: <img src="/SalesAssets/frame2.svg" alt="logo" />,
    title: "CRO & Landing Pages",
    body: "Mobile-first landing pages, A/B tested offers, and funnel optimization built to convert the traffic we're driving.",
  },
  {
    icon: <img src="/SalesAssets/growth.svg" alt="logo" />,
    title: "Growth Strategy",
    body: "Dedicated CMO who owns the full picture. Offer development, market positioning, channel strategy, and margin protection.",
  },
  {
    icon: <img src="/SalesAssets/frame.svg" alt="logo" />,
    title: "Brand Building",
    body: "We've launched and scaled 5+ of our own DTC brands. We don't guess what works — we've put our own money on the line.",
  },
];

const caseStudies = [
  {
    title: "$45K → $250K/mon",
    badge: "60-DAY TRANSFORMATION",
    bodyJsx: (
      <>
        <span className="text-[#c4c7d9] leading-[var(--p-2-line-height)] font-p-2 [font-style:var(--p-2-font-style)] font-[number:var(--p-2-font-weight)] tracking-[var(--p-2-letter-spacing)] text-[length:var(--p-2-font-size)]">
          Scaled ad spend{" "}
        </span>
        <span className="text-[#ffffff] leading-[var(--p-2-line-height)] font-p-2 [font-style:var(--p-2-font-style)] font-[number:var(--p-2-font-weight)] tracking-[var(--p-2-letter-spacing)] text-[length:var(--p-2-font-size)]">
          5.5x
        </span>
        <span className="text-[#c4c7d9] leading-[var(--p-2-line-height)] font-p-2 [font-style:var(--p-2-font-style)] font-[number:var(--p-2-font-weight)] tracking-[var(--p-2-letter-spacing)] text-[length:var(--p-2-font-size)]">
          {" "}
          while simultaneously{" "}
        </span>
        <span className="text-[#ffffff] leading-[var(--p-2-line-height)] font-p-2 [font-style:var(--p-2-font-style)] font-[number:var(--p-2-font-weight)] tracking-[var(--p-2-letter-spacing)] text-[length:var(--p-2-font-size)]">
          lowering nCAC by 60–70%.
        </span>
        <span className="text-[#c4c7d9] leading-[var(--p-2-line-height)] font-p-2 [font-style:var(--p-2-font-style)] font-[number:var(--p-2-font-weight)] tracking-[var(--p-2-letter-spacing)] text-[length:var(--p-2-font-size)]">
          {" "}
          New creative system + restructured campaigns unlocked spend the brand
          didn&apos;t know was possible.
        </span>
      </>
    ),
  },
  {
    title: "$0 → $670K/mo",
    badge: "14-MONTH BUILD — US SUPPLEMENTS",
    body: "Took a US supplement brand from zero revenue to $670K/month with full-stack execution: creative production, paid media, email flows, and offer architecture.",
  },
  {
    title: "$35K → $211K/mo",
    badge: "2-MONTH SPRINT",
    body: "6x revenue in 60 days. The bottleneck wasn't budget — it was creative volume and offer positioning. We fixed both, fast.",
  },
];

const operatorCards = [
  {
    icon: <img src="/SalesAssets/frame.svg" alt="" />,
    title: "We build our own brands",
    body: "Unlike 99.9% of agencies, we put our own capital at risk. We've launched and scaled 5+ DTC brands. Your growth strategy is tested with our money first.",
  },
  {
    icon: <img src="/SalesAssets/frame3.svg" alt="" />,
    title: "72-hour creative cycles",
    body: "Most agencies ship creatives in 2 weeks. We test, kill, and rebuild in 3 days. That velocity compounds into an unfair advantage over 90 days.",
  },
  {
    icon: <img src="/SalesAssets/gear.svg" alt="" />,
    title: (
      <>
        Senior operators,
        <br /> not account managers
      </>
    ),
    body: "Your dedicated CMO has personally managed millions in ad spend. No hand-offs to juniors. No scripts. Direct access to the people making decisions.",
  },
  {
    icon: <img src="/SalesAssets/folder.svg" alt="" />,
    title: "Data from our own portfolio",
    body: "Running our own brands gives us real-time market intelligence that outside agencies simply don't have. We see trends before they show up in your niche.",
  },
  {
    icon: <img src="/SalesAssets/inher.svg" alt="" />,
    title: "One team. Every lever.",
    body: "Creative, media buying, email, CRO, strategy — all in one building. When a hook converts, your email team knows in hours. That feedback loop is the mechanism.",
  },
  {
    icon: <img src="/SalesAssets/globe.svg" alt="" />,
    title: (
      <>
        Global infrastructure,
        <br />
        startup speed
      </>
    ),
    body: "100+ team across Lahore, Dubai, and Hong Kong. Timezone coverage, cost efficiency, and institutional knowledge — with the speed of a 10-person team.",
  },
];

const goodFitItems = [
  "You're doing $50K+/month and need to break through to 7- or 8-figures",
  "You've burned through agencies and want a team that owns outcomes",
  "You want speed — 72-hour creative cycles, not 2-week timelines",
  "You care about profit, not just top-line revenue",
  "You want one team owning every lever — not 4 vendors and a Slack channel",
];

const badFitItems = [
  "You're pre-revenue and looking for a miracle on a $2K/month budget",
  "You want to approve every creative before it goes live (we move too fast)",
  "You're looking for the cheapest option — we're the most effective one",
  "You want a pretty weekly deck and no hard conversations about what's not working",
];

/* ─── Testimonial data ──────────────────────────────────────── */

const testimonials = [
  {
    quote:
      "We didn't just get ads. We got business strategy, product guidance, landing pages, email flows, Amazon setup, and backend financial structure support. They don't operate like an agency — they operate like a growth partner.",
    name: "Leo Martínez",
    role: "Co-Founder — Global Fashion Brand",
    stars: 5,
  },
  {
    quote:
      "In 60 days they took us from $45K to $250K/month. The creative velocity alone was unlike anything we'd seen — by the time our old agency would've shipped one batch, 9Figures had already tested and killed three.",
    name: "Sarah K.",
    role: "Founder — DTC Supplement Brand",
    stars: 5,
  },
  {
    quote:
      "Every agency we'd worked with before owned a channel. 9Figures owned the outcome. They connected creative, media, email, and CRO into one system and the results showed up in our bank account, not a dashboard.",
    name: "James R.",
    role: "CEO — E-commerce Brand",
    stars: 5,
  },
];

/* ─── Sub-components ────────────────────────────────────────── */

/** Testimonial carousel powered by GSAP */
const TestimonialCarousel = () => {
  const [active, setActive] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = (idx: number) => {
    if (!contentRef.current || idx === active) return;
    const el = contentRef.current;
    const exitX = idx > active ? -60 : 60;
    const enterX = idx > active ? 60 : -60;

    gsap.timeline()
      .to(el, { opacity: 0, x: exitX, duration: 0.25, ease: "power2.in" })
      .call(() => setActive(idx))
      .set(el, { x: enterX })
      .to(el, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" });
  };

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((active + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <div id="testimonials" className="flex flex-col w-full items-center justify-center gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[70px] relative flex-[0_0_auto]">
      {/* Header */}
      <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <p className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px] whitespace-nowrap">
          From The Founders
        </p>
        <h2 className="relative w-full max-w-[1068px] [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
          Don&apos;t take our word for it.
        </h2>
      </div>

      {/* Animated content */}
      <div ref={contentRef} className="flex flex-col items-center gap-5 relative self-stretch w-full flex-[0_0_auto] overflow-hidden">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: t.stars }).map((_, i) => (
            <img key={i} className="w-5 h-5" alt="star" src="/SalesAssets/star.svg" />
          ))}
        </div>

        {/* Quote */}
        <div className="relative w-full max-w-[894px]">
          <img
            className="absolute -top-5 left-0 xl:-left-5 w-10 h-10 sm:w-16 sm:h-16"
            alt="quote open"
            src="/SalesAssets/quote.svg"
          />
          <blockquote className="px-8 sm:px-16 py-4 [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-lg sm:text-xl xl:text-2xl text-center tracking-[0] leading-8 xl:leading-9">
            &quot;{t.quote}&quot;
          </blockquote>
          <img
            className="absolute -bottom-5 right-0 xl:-right-5 w-10 h-10 sm:w-16 sm:h-16"
            alt="quote close"
            src="/SalesAssets/vector.svg"
          />
        </div>

        {/* Author */}
        <div className="inline-flex flex-col items-center justify-center gap-2 relative flex-[0_0_auto]">
          <div className="w-fit bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-[number:var(--h4-CARD-font-weight)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] whitespace-nowrap relative mt-[-1.00px] font-h4-CARD text-transparent text-[length:var(--h4-CARD-font-size)] [font-style:var(--h4-CARD-font-style)]">
            {t.name}
          </div>
          <div className="relative w-fit opacity-70 font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] whitespace-nowrap [font-style:var(--p3-font-style)]">
            {t.role}
          </div>
        </div>
      </div>

      {/* Controls: prev arrow + dots + next arrow */}
      <div className="inline-flex items-center gap-4 relative flex-[0_0_auto]">
        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)] hover:border-[#ec4248] transition-colors"
        >
          <img src="/SalesAssets/arrow.png" alt="prev" className="w-5 h-3 rotate-90" />
        </button>

        {/* Dots */}
        <div className="inline-flex items-center gap-2.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`rounded-lg transition-all duration-300 ${
                i === active
                  ? "w-10 h-5 bg-[#ffffff]"
                  : "w-5 h-5 border-[0.8px] border-solid border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
              }`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Next testimonial"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)] hover:border-[#ec4248] transition-colors"
        >
          <img src="/SalesAssets/arrow.png" alt="next" className="w-5 h-3 -rotate-90" />
        </button>
      </div>
    </div>
  );
};

/** Glowing accent blob used inside service/operator cards */
const CardGlow = () => (
  <div className="absolute -top-12 right-[-51px] w-[133px] h-[133px] bg-[#ec4248] rounded-[66.65px] rotate-[-15deg] blur-[32px] opacity-10" />
);

/** Reusable service / operator card */
const FeatureCard = ({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  body: string;
}) => (
  <div className="flex flex-col items-start gap-6 p-6 relative flex-1 self-stretch grow rounded-2xl overflow-hidden border-[0.8px] border-solid border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]">
    <div className="relative w-10 h-10 flex items-center justify-center">
      {icon}
    </div>
    <div className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
      <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter_Display-Bold',Helvetica] font-bold text-dart-contente0e6fa text-2xl tracking-[-1.00px] leading-7">
          {title}
        </div>
      </div>
      <div className="relative self-stretch font-p-2 font-[number:var(--p-2-font-weight)] text-dart-contentc5c8da text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
        {body}
      </div>
    </div>
    <CardGlow />
  </div>
);

/* ─── Main component ────────────────────────────────────────── */

export const PerformanceNarrativeSection = (): JSX.Element => {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const stats2Ref = useRef<HTMLDivElement>(null);

  const [stat1, setStat1] = useState(0);
  const [stat2, setStat2] = useState(0);
  const [stat3, setStat3] = useState(0);
  const [stat4, setStat4] = useState(0);
  const [stat5, setStat5] = useState(0);
  const [stat6, setStat6] = useState(0);
  const [stat7, setStat7] = useState(0);
  const [stat8, setStat8] = useState(0);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStat1(7.1);
          setStat2(1.1);
          setStat3(6001);
          setStat4(72);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = stats2Ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStat5(10);
          setStat6(8);
          setStat7(5);
          setStat8(3);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!track || !wrapper) return;

    const cardWidth = 320;
    const gap = 0;
    const count = systemSteps.length;

    const getMaxX = () => 0;
    const getMinX = () => -(track.scrollWidth - wrapper.offsetWidth);

    const snapPoints = Array.from({ length: count }, (_, i) => -i * (cardWidth + gap));

    const d = Draggable.create(track, {
      type: "x",
      edgeResistance: 0.85,
      bounds: {
        minX: getMinX(),
        maxX: getMaxX(),
      },
      inertia: true,
      snap: snapPoints,
      cursor: "grab",
      activeCursor: "grabbing",
      onPress() {
        gsap.killTweensOf(track);
      },
    })[0];

    const handleResize = () => {
      d.applyBounds({ minX: getMinX(), maxX: getMaxX() });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      d.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="flex flex-col w-full mx-auto max-w-[1440px] items-start relative">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute top-[1984px] right-[-321px] w-96 h-[699px] bg-[#ec424866] rounded-[192px/349.5px] blur-[123px] opacity-[0.21]" />
      <div className="pointer-events-none absolute top-[1712px] left-[-310px] w-[473px] h-[841px] bg-[#ec424866] rounded-[236.5px/420.5px] blur-[123px] opacity-[0.21]" />
      <div className="pointer-events-none absolute top-[2938px] left-[calc(50%_-_565px)] w-[1129px] h-[169px] bg-[#ec424866] rounded-[564.5px/84.5px] blur-[123px] opacity-[0.21]" />

      {/* ── 1. Trusted banner ── */}
      <div className="flex flex-col w-full items-center justify-center gap-[47px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[70px] relative border-[0.9px] border-solid border-transparent [border-image:linear-gradient(90deg,rgba(29,31,33,0)_0%,rgba(241,111,116,1)_52%,rgba(40,42,36,1)_100%)_1]">
        <h2 className="[font-family:'Gilda_Display',Helvetica] font-normal text-[#ec4248] text-2xl sm:text-3xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
          Trusted by DTC brands doing $50K–$5M/month
        </h2>
      </div>

      {/* ── 2. Silent killers ── */}
      <div className="flex flex-col items-center gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[70px] relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col w-full max-w-[614px] items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative self-stretch mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px]">
            Sound Familiar?
          </p>
          <div className="flex flex-col items-center gap-5 relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative w-full [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
              The 4 silent killers behind every &quot;plateau&quot; you&apos;ve
              hit
            </h2>
            <p className="relative w-full sm:w-fit [font-family:'Inter',Helvetica] font-normal text-[#acacac] text-base text-center tracking-[0] leading-6 sm:whitespace-nowrap">
              It&apos;s not your product. It&apos;s not the market. It&apos;s
              the system around it.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:flex xl:flex-row w-full items-start gap-5 relative">
          {silentKillers.map((item, idx) => (
            <div key={idx} className="contents">
              <div className="flex flex-col items-center justify-center gap-6 relative flex-1 grow">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  {item.icon}
                </div>
                <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="[font-family:'Inter_Display-Bold',Helvetica] font-bold relative self-stretch mt-[-1.00px] text-dart-contente0e6fa text-xl xl:text-2xl text-center tracking-[-1.00px] leading-7">
                    {item.title}
                  </div>
                  <div className="relative self-stretch opacity-70 font-p-2 font-[number:var(--p-2-font-weight)] text-[#ffffff] text-[length:var(--p-2-font-size)] text-center tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                    {item.body}
                  </div>
                </div>
              </div>
              {idx < silentKillers.length - 1 && (
                <div className="hidden xl:block relative bg-gray-800 self-stretch w-px" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── 3. The 9figures System ── */}
      <div className="flex flex-col items-center gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[70px] relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col w-full items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative self-stretch mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px]">
            The 9figures System
          </p>
          <div className="flex flex-col items-center gap-5 relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative w-full [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
              We don&apos;t run your ads. <br />
              We architect your revenue.
            </h2>
            <p className="relative w-full max-w-[572px] [font-family:'Inter',Helvetica] font-normal text-[#acacac] text-base text-center tracking-[0] leading-6">
              One integrated system. Every growth lever connected.
              <br />
              72-hour creative cycles. This is what scaling actually looks like.
            </p>
          </div>
        </div>

        {/* Draggable step cards */}
        <div ref={wrapperRef} className="relative self-stretch w-full overflow-hidden cursor-grab active:cursor-grabbing">
          <div ref={trackRef} className="flex min-w-max items-start relative will-change-transform">
            {systemSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-5 relative w-[320px] shrink-0"
              >
                {/* Number badge */}
                <div className="relative w-[91px] h-[54px]">
                  <div className="absolute flex items-center justify-center top-0 left-0 w-[89px] h-[54px] bg-[#f59da0] rounded-[27px]" />
                  <div className="absolute mr-2 inset-0 flex items-center justify-center [font-family:'Syncopate',Helvetica] font-bold text-[#12141d] text-[40px] text-center tracking-[-3.60px] leading-[48.4px] whitespace-nowrap">
                    {step.num}
                  </div>
                </div>

                <div className="relative bg-gray-800 self-stretch w-full h-px" />

                <div className="flex flex-col items-start gap-4 p-4 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter_Display-Bold',Helvetica] font-bold text-dart-contente0e6fa text-2xl tracking-[-1.00px] leading-7">
                    {step.title}
                  </div>
                  <div className="relative self-stretch font-p-2 font-[number:var(--p-2-font-weight)] text-[#acacac] text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                    {step.body}
                  </div>
                  <div className="inline-flex flex-col items-center justify-center gap-2.5 px-5 py-2 relative flex-[0_0_auto] bg-[#ec42481a] rounded-lg">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Outfit',Helvetica] font-medium text-[#ec4248] text-sm text-center tracking-[0] leading-[22px] whitespace-nowrap">
                      {step.badge}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 4. Top stats row ── */}
      <div ref={statsRef} className="px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[70px] grid grid-cols-2 xl:flex xl:flex-row items-start justify-center gap-6 xl:gap-[50px] relative self-stretch w-full flex-[0_0_auto]">
        {/* Stat 1 – $7.1M+ */}
        <div className=" flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat1}
              format={{ style: "currency", currency: "USD", minimumFractionDigits: 1, maximumFractionDigits: 1, notation: "compact", compactDisplay: "short" }}
              suffix="M+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            Revenue Generated <br />
            for Clients
          </div>
        </div>

        <div className="hidden xl:block relative bg-gray-800 w-px h-[98px]" />

        {/* Stat 2 – $1.1M+ */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat2}
              format={{ style: "currency", currency: "USD", minimumFractionDigits: 1, maximumFractionDigits: 1, notation: "compact", compactDisplay: "short" }}
              suffix="M+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            Record Revenue From <br />a Single Creative
          </div>
        </div>

        <div className="hidden xl:block relative bg-gray-800 w-px h-[98px]" />

        {/* Stat 3 – $6,001+ */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat3}
              prefix=""
              suffix="+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            Creatives Produced <br />
            since 2023
          </div>
        </div>

        <div className="hidden xl:block relative bg-gray-800 w-px h-[98px]" />

        {/* Stat 4 – 72hrs */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat4}
              suffix="hrs"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            Average Creative <br />
            turnaround
          </div>
        </div>
      </div>

      {/* ── 5. Full Circle Performance ── */}
      <div className="flex flex-col w-full items-center gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[72px] relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px] whitespace-nowrap">
            Full Circle Performance
          </p>
          <h2 className="relative w-fit [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[56px]">
            Everything under one roof.
            <br />
            Every dot connected.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 items-start gap-5 xl:gap-8 relative self-stretch w-full flex-[0_0_auto]">
          {serviceCards.map((card, idx) => (
            <FeatureCard
              key={idx}
              icon={card.icon}
              title={card.title}
              body={card.body}
            />
          ))}
        </div>
      </div>

      {/* ── 6. Proof / Case studies ── */}
      <div className="flex flex-col w-full items-center gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[72px] relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px] whitespace-nowrap">
            Proof, Not Promises
          </p>
          <h2 className="relative w-full max-w-[1068px] [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
            The receipts.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:flex xl:flex-row items-center justify-center gap-5 xl:gap-8 relative self-stretch w-full flex-[0_0_auto]">
          {caseStudies.map((cs, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center gap-6 p-6 relative flex-1 self-stretch grow rounded-2xl border-[0.8px] border-solid border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
            >
              <div className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter_Display-Bold',Helvetica] font-bold text-dart-contente0e6fa text-2xl tracking-[-1.00px] leading-7">
                    {cs.title}
                  </div>
                  <div className="relative w-fit [font-family:'Outfit',Helvetica] font-medium text-[#ec4248] text-sm text-center tracking-[0] leading-[16.8px] whitespace-nowrap">
                    {cs.badge}
                  </div>
                </div>
                <div className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-dart-contentc5c8da text-sm tracking-[0] leading-[14px]">
                  {cs.bodyJsx ? (
                    cs.bodyJsx
                  ) : (
                    <span className="font-p-2 font-[number:var(--p-2-font-weight)] text-dart-contentc5c8da text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                      {cs.body}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 7. Founder quote ── */}
      <div className="flex flex-col lg:flex-row items-center xl:items-start pt-10 xl:pt-[70px] pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="relative w-full lg:w-[640px] xl:h-[562px] xl:shrink-0">
          <img
            className="w-full xl:absolute xl:top-0 xl:left-0 xl:w-[640px] xl:h-[562px] object-cover"
            alt="Image"
            src="/SalesAssets/group.svg"
          />
          <div className="hidden xl:block absolute top-[355px] left-[3px] w-[640px] h-[207px] bg-[linear-gradient(180deg,rgba(18,20,29,0)_0%,rgba(18,20,29,1)_100%)]" />
        </div>

        <div className="flex flex-col flex-1 items-start gap-8 xl:gap-[50px] px-4 sm:px-12 xl:pl-0 xl:pr-[156px] py-8 xl:py-0 relative">
          <img
            className="hidden lg:block relative w-[70px] h-[52px] xl:w-[100px] xl:h-[75px]"
            alt="Vector"
            src="/SalesAssets/vector.svg"
          />

          <p className="relative self-stretch [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-lg sm:text-xl xl:text-2xl tracking-[0] leading-8 xl:leading-9">
            Most agencies are built to service clients. We built 9Figures to
            grow them — because we&apos;re scaling our own brands with the exact
            same playbook. When we win for you, we prove our system works.
            There&apos;s no misalignment.
          </p>

          <div className="inline-flex items-start gap-6 relative flex-[0_0_auto]">
            <div className="relative bg-white w-[3px] mt-2 h-12" />
            <div className="flex flex-col items-start gap-2 relative">
              <div className="self-stretch font-normal tracking-[0] leading-9 relative mt-[-1.00px] [font-family:'Outfit',Helvetica] text-transparent text-xl xl:text-2xl">
                <span className="text-[#ffffff]">ALI </span>
                <span className="[font-family:'Pathway_Extreme',Helvetica] text-[#ffffff99] text-[21px] leading-[31.5px]">
                  |
                </span>
                <span className="text-[#ffffff99]"> FOUNDER, 9FIGURES</span>
              </div>
              <div className="relative self-stretch opacity-70 [font-family:'Inter',Helvetica] font-normal text-white text-[16.2px] tracking-[0] leading-[25.2px]">
                Building brands since 2016 · $700K/day Meta spend
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 8. Bottom stats row ── */}
      <div ref={stats2Ref} className="pt-0 pb-10 xl:pb-[70px] px-4 sm:px-12 xl:px-[156px] grid grid-cols-2 xl:flex xl:flex-row items-start justify-center gap-6 xl:gap-[50px] relative self-stretch w-full flex-[0_0_auto]">
        {/* 8+ Years */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat6}
              suffix="+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
            <span className="relative w-fit [font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-base tracking-[0] leading-4 whitespace-nowrap">
              Years
            </span>
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            In Paid Acquisition &amp; Dtc
          </div>
        </div>

        <div className="hidden xl:block relative w-px h-[79px] bg-gray-800" />

        {/* 5+ brands */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat7}
              suffix="+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
            <span className="relative w-fit [font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-base tracking-[0] leading-4 whitespace-nowrap">
              brands
            </span>
          </div>
          <div className="relative w-fit [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px] whitespace-nowrap">
            Built &amp; Scaled Internally
          </div>
        </div>

        <div className="hidden xl:block relative w-px h-[79px] bg-gray-800" />

        {/* 10+ team */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat5}
              suffix="+"
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
          </div>
          <div className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px]">
            Team Members
          </div>
        </div>

        <div className="hidden xl:block relative w-px h-[79px] bg-gray-800" />

        {/* 3 Hubs */}
        <div className="flex flex-col items-center gap-2 relative flex-1 self-stretch grow rounded-[30px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <NumberFlow
              value={stat8}
              className="[font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-[26px] sm:text-[34px] xl:text-[44px] tracking-[0] leading-tight xl:leading-[52px]"
            />
            <span className="relative w-fit [font-family:'Unbounded',Helvetica] font-medium text-[#ec4248] text-base tracking-[0] leading-4 whitespace-nowrap">
              Hubs
            </span>
          </div>
          <div className="relative w-fit [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-base text-center tracking-[0] leading-[19.2px] whitespace-nowrap">
            Lahore · Dubai · Hong Kong
          </div>
        </div>
      </div>

      {/* ── 9. Why Us / Operators ── */}
      <div className="flex flex-col w-full items-center gap-8 xl:gap-12 px-4 sm:px-12 xl:px-[156px] py-10 xl:py-[72px] relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px] whitespace-nowrap">
            Why Us, Specifically
          </p>
          <h2 className="relative w-full max-w-[1068px] [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
            We&apos;re not an agency.
            <br />
            We&apos;re operators.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 items-start gap-5 xl:gap-8 relative self-stretch w-full flex-[0_0_auto]">
          {operatorCards.map((card, idx) => (
            <FeatureCard
              key={idx}
              icon={card.icon}
              title={card.title}
              body={card.body}
            />
          ))}
        </div>
      </div>

      {/* ── 10. Testimonial carousel ── */}
      <TestimonialCarousel />

      {/* ── 11. Honest Truth / Fit section ── */}
      <div className="flex flex-col w-full items-start gap-8 xl:gap-[50px] px-4 sm:px-12 xl:px-[100px] py-10 xl:py-[70px] relative flex-[0_0_auto]">
        <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
          <p className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px] whitespace-nowrap">
            Honest Truth
          </p>
          <h2 className="relative w-full max-w-[1068px] [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[48px]">
            This isn&apos;t for everyone. <br />
            And that&apos;s the point.
          </h2>
        </div>

        <div className="flex flex-col xl:flex-row items-stretch gap-5 xl:gap-8 relative self-stretch w-full flex-[0_0_auto]">
          {/* Good fit */}
          <div className="flex flex-col items-start gap-6 p-6 relative flex-1 grow bg-[#0606294c] rounded-[20px] shadow-[-23px_17px_62px_#00a8f00d,-90px_68px_113px_#00a8f00a,-203px_152px_152px_#00a8f008,-361px_270px_180px_#00a8f003,-564px_422px_197px_transparent]">
            <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-semibold italic text-[#00a63e] text-xl xl:text-2xl tracking-[-0.48px] leading-[26.4px]">
                We&apos;re built for you if:
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
              {goodFitItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex min-h-[72px] h-auto items-center gap-4 xl:gap-6 p-4 xl:p-6 relative self-stretch w-full rounded-2xl border-[0.8px] border-solid border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
                >
                  <img
                    className="relative flex-[0_0_auto]"
                    alt="Frame"
                    src="/SalesAssets/tick.svg"
                  />
                  <div className="relative flex items-center flex-1 [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base xl:text-lg tracking-[0] leading-[26.8px]">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bad fit */}
          <div className="flex flex-col items-start gap-6 p-6 relative flex-1 grow bg-[#0606294c] rounded-[20px]">
            <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-semibold italic text-[#ff6067] text-xl xl:text-2xl tracking-[-0.48px] leading-[26.4px]">
                We&apos;re not the right fit if:
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 relative flex-1 self-stretch w-full grow">
              {badFitItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center gap-4 xl:gap-6 p-4 xl:p-6 relative flex-1 self-stretch w-full grow rounded-2xl border-[0.8px] border-solid border-[#31415780] bg-[linear-gradient(135deg,rgba(29,41,61,0.5)_0%,rgba(15,23,43,0.5)_100%)]"
                >
                  <img
                    className="relative w-6 h-6"
                    alt="Basil cross solid"
                    src="/SalesAssets/cross.svg"
                  />
                  <div className="relative flex items-center flex-1 [font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base xl:text-lg tracking-[0] leading-[26.8px]">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
