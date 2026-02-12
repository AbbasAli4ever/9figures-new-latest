"use client";
import Image from "next/image";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const testimonials = [
  {
    stars: "/MetaAssets/testimonialssection.svg",
    quote:
      "We went from constantly worrying about account bans to scaling $10k/day in our first week. MetaScale completely changed our business.",
    metric: "$2.5M monthly ad spend",
    author: {
      name: "Sarah Chen",
      role: "CEO, GrowthLabs Agency",
      avatar: "/MetaAssets/image--sarah-chen-.png",
    },
  },
  {
    stars: "/MetaAssets/testimonialssection.svg",
    quote:
      "The support team responds in minutes, not days. Having a direct line to actual Meta reps has been invaluable for our campaigns.",
    metric: "99.9% account uptime",
    author: {
      name: "Marcus Rodriguez",
      role: "Performance Marketing Director",
      avatar: "/MetaAssets/image--marcus-rodriguez-.png",
    },
  },
  {
    stars: "/MetaAssets/testimonialssection.svg",
    quote:
      "After our third account ban in 2 months, we switched to MetaScale. Zero issues since. Best decision we've made for our business.",
    metric: "$500k+ monthly revenue",
    author: {
      name: "Emily Watson",
      role: "Founder, Ecom Empire",
      avatar: "/MetaAssets/image--emily-watson-.png",
    },
  },
];

export const TestimonialSection = (): JSX.Element => {
  return (
    <div className="">
      <div className="relative">
        <div
          className="absolute hidden md:block"
          style={{
            width: "219px",
            height: "1578px",
            borderRadius: "1578px",
            background:
              "radial-gradient(50% 50% at 50% 50%, #2062BA 0%, rgba(33, 101, 191, 0.00) 100%)",
            filter: "blur(174.85px)",
          }}
        ></div>

        <div
          className="absolute -right-48 md:-right-96 border-2 border-white"
          style={{
            width: "600px",
            height: "800px",
            borderRadius: "1578px",
            opacity: 0.5,
            background:
              "radial-gradient(50% 50% at 50% 50%, #2062BA 0%, rgba(33, 101, 191, 0.00) 100%)",
            filter: "blur(174.85px)",
          }}
        ></div>
      </div>
      <section className="flex flex-col max-w-[1240px] mx-auto gap-8 md:gap-12 px-6 md:px-0 py-16 md:py-[150px] w-full relative">
        
        <motion.div
          className="flex flex-col [font-family:'Outfit',Helvetica]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="text-[#C5C8DA] text-[28px] md:text-[44px] font-bold leading-[110%]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Trusted by Agencies
          </motion.span>
          <motion.span
            className="bg-gradient-to-r from-white from-[17.31%] to-[#AFBEFA] bg-clip-text text-transparent text-[32px] md:text-[66px] font-bold leading-[110%]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Running $50M+/year <br className="hidden md:block" /> in{" "}
            <span className="text-[#fd0] text-[32px] md:text-[66px] font-semibold italic leading-[110%] [font-family:'Playfair_Display',serif]">
              Ad Spend
            </span>
          </motion.span>
        </motion.div>
        <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-8 w-full">
          
          {/* Static Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-auto"
          >
            <Card className="w-full md:w-[280px] shrink-0 rounded-[20px] md:rounded-[30px] border-[#374467] bg-transparent">
              <CardContent className="flex flex-col h-full min-h-[280px] md:min-h-[417px] items-start max-sm:justify-between  md:gap-10 p-4 md:p-6">
                <Image
                  className="w-[120px] md:w-[156px] h-7 md:h-9"
                  alt="Group"
                  src="/MetaAssets/group-4-1-1.png"
                  width={156}
                  height={36}
                />

                <div className="w-full [font-family:'Lato',Helvetica] font-normal text-[44px] md:text-[44px] tracking-[0] leading-[44px] md:leading-[44px]">
                  <span className="font-bold text-white leading-[36px] md:leading-[48.4px]">
                    What owners
                    <br />
                    Say About
                  </span>
                  <span className="font-bold text-white leading-[44px] md:leading-[48.4px]">
                    {" "}
                  </span>
                  <span className="[font-family:'Playfair_Display',Helvetica] font-semibold text-[#ffdd00] text-[66px] md:text-[66px] leading-[66px] md:leading-[66px]">
                    9Figure
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          

          {/* Marquee Container */}
          <motion.div
            className="flex-1 overflow-hidden relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
             <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#0c112a] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#0c112a] to-transparent z-10 pointer-events-none" />
            
            <div className="flex gap-4 md:gap-8 animate-marquee-testimonials">
              
              {/* First set of testimonials */}
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="w-[260px] md:w-[300px] shrink-0 rounded-[20px] md:rounded-[30px] border-none bg-headings"
                >
                  <CardContent className="flex flex-col h-full min-h-[350px] md:min-h-[417px] items-start justify-between p-4 md:p-6">
                    <Image
                      className="w-[180px] md:w-[238.4px] h-4 md:h-5"
                      alt="Testimonials section"
                      src={testimonial.stars}
                      width={238}
                      height={20}
                    />

                    <p className="[font-family:'Outfit',Helvetica] font-normal text-dart-contente0e6fa text-sm md:text-base tracking-[0] leading-[20px] md:leading-[23.8px]">
                      {testimonial.quote}
                    </p>

                    <Badge
                      variant="outline"
                      className="rounded-[10px] border-[0.8px] border-[#4690ff4c] bg-[linear-gradient(90deg,rgba(70,144,255,0.1)_0%,rgba(32,98,186,0.1)_100%)] px-3 md:px-[16.8px] py-2 md:py-[8.8px] h-auto"
                    >
                      <span className="[font-family:'Arial-Bold',Helvetica] font-bold text-[#4690ff] text-xs md:text-sm tracking-[0] leading-4 md:leading-5 whitespace-nowrap">
                        {testimonial.metric}
                      </span>
                    </Badge>

                    <div className="flex items-center gap-3 md:gap-4 w-full">
                      <Avatar className="w-10 h-10 md:w-12 md:h-12 border-[1.6px] border-[#4690ff80]">
                        <AvatarImage
                          src={testimonial.author.avatar}
                          alt={testimonial.author.name}
                        />
                      </Avatar>

                      <div className="flex flex-col gap-0.5 md:gap-1">
                        <h4 className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-transparent text-sm md:text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] whitespace-nowrap [font-style:var(--h4-CARD-font-style)]">
                          {testimonial.author.name}
                        </h4>

                        <p className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-xs md:text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                          {testimonial.author.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {/* Duplicate set for seamless loop */}
              {testimonials.map((testimonial, index) => (
                <Card
                  key={`dup-${index}`}
                  className="w-[260px] md:w-[300px] shrink-0 rounded-[20px] md:rounded-[30px] border-none bg-headings"
                >
                  <CardContent className="flex flex-col h-full min-h-[350px] md:min-h-[417px] items-start justify-between p-4 md:p-6">
                    <Image
                      className="w-[180px] md:w-[238.4px] h-4 md:h-5"
                      alt="Testimonials section"
                      src={testimonial.stars}
                      width={238}
                      height={20}
                    />

                    <p className="[font-family:'Outfit',Helvetica] font-normal text-dart-contente0e6fa text-sm md:text-base tracking-[0] leading-[20px] md:leading-[23.8px]">
                      {testimonial.quote}
                    </p>

                    <Badge
                      variant="outline"
                      className="rounded-[10px] border-[0.8px] border-[#4690ff4c] bg-[linear-gradient(90deg,rgba(70,144,255,0.1)_0%,rgba(32,98,186,0.1)_100%)] px-3 md:px-[16.8px] py-2 md:py-[8.8px] h-auto"
                    >
                      <span className="[font-family:'Arial-Bold',Helvetica] font-bold text-[#4690ff] text-xs md:text-sm tracking-[0] leading-4 md:leading-5 whitespace-nowrap">
                        {testimonial.metric}
                      </span>
                    </Badge>

                    <div className="flex items-center gap-3 md:gap-4 w-full">
                      <Avatar className="w-10 h-10 md:w-12 md:h-12 border-[1.6px] border-[#4690ff80]">
                        <AvatarImage
                          src={testimonial.author.avatar}
                          alt={testimonial.author.name}
                        />
                      </Avatar>

                      <div className="flex flex-col gap-0.5 md:gap-1">
                        <h4 className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-transparent text-sm md:text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] whitespace-nowrap [font-style:var(--h4-CARD-font-style)]">
                          {testimonial.author.name}
                        </h4>

                        <p className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-xs md:text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                          {testimonial.author.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Marquee Animation Styles */}
        <style jsx>{`
          @keyframes marquee-testimonials {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-300px * 3 - 32px * 3));
            }
          }
          .animate-marquee-testimonials {
            animation: marquee-testimonials 20s linear infinite;
          }
        `}</style>
      </section>
    </div>
  );
};
