"use client";

import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const testimonials = [
  {
    stars: "/GoogleAssets/container.svg",
    text: "We've scaled our clients' ad spend 10x in 6 months without a single account suspension. 9-Figure gave us the infrastructure we needed to grow confidently.",
    name: "Ayesha Khan",
    title: "Agency Owner ,Digital Growth Partners",
  },
  {
    stars: "/GoogleAssets/container.svg",
    text: "Account stability was killing our performance. Since switching to 9-Figure, we focus on optimization instead of fighting Google support. Game changer.",
    name: "Michael R.",
    title: "Media Buyer, E-commerce Agency",
  },
  {
    stars: "/GoogleAssets/container.svg",
    text: "The 48-hour setup time is no joke. We went from inquiry to running campaigns faster than I thought possible. The support team is incredibly responsive.",
    name: "Jennifer L.",
    title: "Growth Lead, SaaS Company",
  },
];

export const FAQSection = (): JSX.Element => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !marqueeRef.current) return;

    const marqueeContainer = marqueeRef.current;
    const cards = marqueeContainer.querySelectorAll(".testimonial-card");

    if (cards.length === 0) return;

    // Calculate total width of one set of cards
    const cardWidth = (cards[0] as HTMLElement).offsetWidth;
    const gap = 32; // 8 * 4 = 32px (gap-8)
    const totalWidth = (cardWidth + gap) * testimonials.length;

    // Set initial position
    gsap.set(marqueeContainer, { x: 0 });

    // Create infinite loop animation
    const animation = gsap.to(marqueeContainer, {
      x: -totalWidth,
      duration: 30,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
      },
    });

    return () => {
      animation.kill();
    };
  }, []);

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="flex flex-col max-w-[1440px] mx-auto sm:flex-row w-full items-center gap-8 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 relative overflow-hidden">
      
      <Card className="flex h-[417px] w-full max-w-[360px] sm:w-[360px] flex-col items-start gap-[100px] p-6 rounded-[30px] border border-solid border-[#374467] bg-transparent relative z-10" data-aos="fade-up">
        <CardContent className="p-0 w-full flex flex-col gap-12">
          <img className="w-[156px] h-9" alt="Group" src="/GoogleAssets/group-4-1.png" />
          <div className="[font-family:'Lato',Helvetica] font-normal text-transparent text-[44px] tracking-[0] leading-[44px]">
            <span className="font-bold text-[#FFFFFF] leading-[48.4px]">
              What Founders Say About{" "}
            </span>

            <span className="[font-family:'Playfair_Display',Helvetica] font-semibold text-[#FFDD00] text-[66px] leading-[66px]">
              9Figure
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="relative overflow-hidden " data-aos="fade-up" data-aos-delay="100">
        <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#0c112a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#0c112a] to-transparent z-10 pointer-events-none" />
        <div ref={marqueeRef} className="flex items-start gap-8">
          {duplicatedTestimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="testimonial-card relative flex flex-col h-[417px] items-start gap-6 p-6 w-[302px] bg-headings rounded-[30px] border-0 flex-shrink-0"
              >
              <CardContent className=" p-0 w-full flex flex-col gap-6">
                <div className="flex flex-col items-start gap-6 w-full">
                  <img
                    className="w-[116px] h-5"
                    alt="Container"
                    src={testimonial.stars}
                  />
                  <div className="flex flex-col items-start gap-4 w-full">
                    <p className="[font-family:'Outfit',Helvetica] font-normal text-dart-contente0e6fa text-base tracking-[0] leading-[23.8px]">
                      {testimonial.text}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-6 flex flex-col items-start gap-3 w-full">
                  <Separator className="w-[84%] h-px bg-[#374467]" />
                  <div className="flex flex-col items-start gap-2">
                    <h4 className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-transparent text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] whitespace-nowrap [font-style:var(--h4-CARD-font-style)]">
                      {testimonial.name}
                    </h4>
                    <p className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] whitespace-nowrap [font-style:var(--p3-font-style)]">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};