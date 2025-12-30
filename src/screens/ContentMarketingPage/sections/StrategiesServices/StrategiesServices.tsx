'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  content: string;
}

const services: Service[] = [
  {
    id: 'growth-marketing',
    title: 'Growth & Marketing Strategy',
    content: 'We partner with your team to develop data-driven growth strategies that scale. Our approach combines deep market analysis with agile execution to identify and capitalize on high-impact opportunities. We help you build sustainable competitive advantages through strategic positioning and continuous optimization.'
  },
  {
    id: 'paid-social',
    title: 'Paid Social',
    content: 'Transform your social media presence into a revenue-generating machine. We craft compelling campaigns across all major platforms including Facebook, Instagram, LinkedIn, and TikTok. Our data-driven approach ensures every dollar spent delivers measurable results and sustainable growth.'
  },
  {
    id: 'b2b-advertising',
    title: 'B2B Advertising',
    content: 'Reach decision-makers where they are. Our B2B advertising strategies combine LinkedIn precision targeting with multi-channel campaigns that drive qualified leads. We understand the complex B2B buying journey and create campaigns that nurture prospects from awareness to conversion.'
  },
  {
    id: 'affiliate',
    title: 'Affiliate Partnerships',
    content: 'If you\'re looking to outsource your marketing channel management, we can help. We build and manage high-performing affiliate programs that drive incremental revenue. Our network of trusted partners and proven optimization strategies ensure you get maximum value from every affiliate relationship.'
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization',
    content: 'Drive free traffic from the organic search results. Our SEO strategies combine technical excellence with content that ranks. We focus on sustainable, white-hat techniques that deliver long-term results and protect your brand reputation while driving qualified organic traffic.'
  },
  {
    id: 'geo',
    title: 'Optimization of Generative Engines',
    content: 'Stay ahead of the curve with GEO strategies designed for AI-powered search. We help you optimize for ChatGPT, Perplexity, and other generative engines that are reshaping how people discover brands. Position your brand at the forefront of this revolutionary search paradigm.'
  },
  {
    id: 'cro',
    title: 'Optimization of Conversion Rate',
    content: 'Turn more visitors into customers. Our CRO approach uses data-driven testing and behavioral science to systematically improve your conversion rates. We identify friction points, test hypotheses, and implement changes that significantly impact your bottom line.'
  },
  {
    id: 'lifecycle',
    title: 'Marketing Throughout Life',
    content: 'Engage customers at every stage of their journey. We create sophisticated lifecycle marketing programs that nurture leads, activate users, retain customers, and maximize lifetime value. Our automated workflows ensure the right message reaches the right person at the right time.'
  },
  {
    id: 'product-marketing',
    title: 'Marketing of Products',
    content: 'Strategically position and launch products that resonate. We help you craft compelling product narratives, identify target segments, and develop go-to-market strategies that drive adoption. Our approach ensures your product story cuts through the noise and connects with customers.'
  },
  {
    id: 'product-development',
    title: 'Product-Driven Development',
    content: 'Build products people actually want. We bridge the gap between marketing insights and product development, ensuring customer needs drive your roadmap. Our process combines user research, rapid prototyping, and iterative testing to minimize risk and maximize product-market fit.'
  },
  {
    id: 'traditional-media',
    title: 'TV, Radio, and Podcasts',
    content: 'Break through the digital noise with traditional and podcast advertising. We create memorable campaigns for TV, radio, and popular podcasts that build brand awareness and drive measurable results. Our media buying expertise ensures you get premium placements at competitive rates.'
  },
  {
    id: 'marketplaces',
    title: 'Online marketplaces',
    content: 'Our ecommerce marketplace team will assist you in formulating strategies, setting up your storefront, and enhancing product listings to boost visibility and conversions on platforms like Amazon, eBay, and Etsy.'
  },
  {
    id: 'content',
    title: 'Marketing with Content',
    content: 'Create content that educates, engages, and converts. Our content marketing strategies blend storytelling with SEO best practices to build authority and drive organic growth. We help you develop a sustainable content engine that attracts and nurtures your ideal customers.'
  },
  {
    id: 'community',
    title: 'Community Marketing & Social Media',
    content: 'Drive force of the creator of scrolling Cult to pulled one is created and amplified your movement. You\'ve just transformed your customers into advocates who authentically promote your brand. We help you build and nurture engaged communities that drive organic growth.'
  },
  {
    id: 'influencer',
    title: 'Marketing for Influencers and Creators',
    content: 'Amplify your reach through authentic partnerships. We connect you with influencers who align with your brand values and have genuine influence over your target audience. Our data-driven approach ensures every partnership delivers measurable ROI.'
  },
  {
    id: 'innovative',
    title: 'Innovative Services',
    content: 'Are you trying to do something that no usual checklist or typical strategy can solve? We love taking on unique challenges and developing custom solutions. Our team thrives on solving complex marketing problems that require creative thinking and technical expertise.'
  },
  {
    id: 'direct-mail',
    title: 'CGI and Direct Mail',
    content: 'Cut through digital clutter with tangible impact. We create sophisticated direct mail campaigns and eye-catching CGI content that captures attention in the physical and digital worlds. Perfect for high-value prospects and standing out in crowded markets.'
  },
  {
    id: 'analytics',
    title: 'Measurement, Attribution, and Analytics',
    content: 'Make decisions based on data, not gut feelings. We implement robust analytics frameworks that track every touchpoint and accurately attribute revenue to marketing activities. Our dashboards provide real-time visibility into what\'s working and what\'s not.'
  },
  {
    id: 'automation',
    title: 'Automation and Marketing Operations',
    content: 'Scale your marketing without scaling your team. We design and implement marketing automation systems that nurture leads, personalize experiences, and drive efficiency. Our MarTech expertise ensures your stack works together seamlessly.'
  },
  {
    id: 'omnichannel',
    title: 'Omnichannel Marketing',
    content: 'Create seamless experiences across all touchpoints. Our omnichannel strategies ensure consistent messaging and cohesive customer journeys whether prospects engage via email, social media, search, or in-person. We orchestrate all channels to work together toward common goals.'
  },
  {
    id: 'events',
    title: 'Paid and Event Marketing',
    content: 'We help you of each event, big or small you need. Whether you\'re launching a new product, hosting a virtual summit, or sponsoring a trade show, we create comprehensive event marketing strategies that maximize attendance, engagement, and post-event ROI.'
  }
];

export default function StrategiesServices() {
  const [openItems, setOpenItems] = useState<string[]>(['growth-marketing', 'paid-social']);

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const midpoint = Math.ceil(services.length / 2);
  const leftColumn = services.slice(0, midpoint);
  const rightColumn = services.slice(midpoint);

  return (
    <div className="min-h-screen  bg-[radial-gradient(50%_50%_at_50%_50%,#2062BA_0%,rgba(165,33,191,0)_100%)]  py-16 px-4 sm:px-6 lg:px-8 ">
   
  
      <div className="max-w-7xl mx-auto pb-40 ">
        {/* Header */}
        <div className="text-center pt-22 pb-10 lg:pt-52 lg:pb-20">
          <h1 className="text-4xl sm:text-5xl font-[Outfit]  text-white lg:text-[66px] font-semibold mb-4">
            Strategies <span className="font-['Playfair_Display'] italic  text-[#FFDD00]">&</span> Services
          </h1>
          <p className="text-gray-400 text-sm sm:text-[20px] font-light max-w-3xl mx-auto leading-[30px]">
          Everyone on our team has relevant experience. That's why we don't create standard playbooks. Instead, we collaborate with leading talent from esteemed brands who share their existing playbooks. By teaming up with top strategists and operators across various functions and specialties, we can tailor a reliable path ahead. 
          </p>
        </div>

        {/* Services Grid - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Mobile/Tablet: Single Column */}
          <div className="lg:hidden space-y-4">
            {services.map((service) => (
              <ServiceItem
                key={service.id}
                service={service}
                isOpen={openItems.includes(service.id)}
                onToggle={() => toggleItem(service.id)}
              />
            ))}
          </div>

          {/* Desktop: Two Columns */}
          <div className="hidden lg:block space-y-4">
            {leftColumn.map((service) => (
              <ServiceItem
                key={service.id}
                service={service}
                isOpen={openItems.includes(service.id)}
                onToggle={() => toggleItem(service.id)}
              />
            ))}
          </div>

          <div className="hidden lg:block space-y-4">
            {rightColumn.map((service) => (
              <ServiceItem
                key={service.id}
                service={service}
                isOpen={openItems.includes(service.id)}
                onToggle={() => toggleItem(service.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceItem({
  service,
  isOpen,
  onToggle,
}: {
  service: Service;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-[18px] bg-[rgba(6,6,41,0.30)] border-gray-600  hover:border-blue-400 transition-colors duration-300">
      <button
        onClick={onToggle}
        className="w-full
    flex
    py-5 pr-4
    items-start
    justify-between
    text-left
    group
    relative
"
        aria-expanded={isOpen}
      >
         {/* Short left border */}
  <span
    className="
      absolute
      left-0
      top-1/2
      -translate-y-1/2
      h-8
      w-[3px]
      bg-[#F6CC01]
      rounded-full
    "
  />
        <h3 className="text-base lg:text-[22px] px-5 font-normal text-white  transition-colors duration-300 ">
          {service.title}
        </h3>
       <span
  className={`
    flex-shrink-0
    text-white

    transition-all
    duration-300
    my-auto
    text-2xl
    leading-none
    ${isOpen ? 'rotate-180' : 'rotate-0'}
  `}
>
  {isOpen ? '−' : '+'}
</span>

      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-400 font-light px-5 pb-5 text-sm sm:text-[18px] leading-[20px] lg:leading-[30px]">
          {service.content}
        </p>
      </div>
    </div>
  );
}
