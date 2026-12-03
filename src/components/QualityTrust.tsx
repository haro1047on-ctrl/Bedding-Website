import React from 'react';

const ShippingMark: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 text-[#2C1F16]" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="7" y="13" width="26" height="19" rx="1.5" />
    <path d="M7 19h26" />
    <path d="M16 13V9a4 4 0 0 1 8 0v4" />
    <path d="M20 19v13" />
  </svg>
);

const DispatchMark: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 text-[#2C1F16]" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="20" cy="21" r="11" />
    <path d="M17 7h6" />
    <path d="M20 10V7" />
    <path d="M20 21V15" />
    <path d="M20 21l4.5 3" />
  </svg>
);

const CraftMark: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 text-[#2C1F16]" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 31V11a3 3 0 0 1 3-3h20" />
    <path d="M14 31V14h17" />
    <path d="M11 20h1.5M11 25h1.5M20 11v1.5M25 11v1.5" />
  </svg>
);

const FibreMark: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 text-[#2C1F16]" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 33V10" />
    <path d="M20 16c-5-4-9-2-9 2 4 1 7 0 9-2Z" />
    <path d="M20 22c5-4 9-2 9 2-4 1-7 0-9-2Z" />
    <path d="M20 10c-2-3-5-4-7-2 1 3 4 4 7 2Z" />
  </svg>
);

export const QualityTrust: React.FC = () => {
  const trustPoints = [
    {
      Mark: ShippingMark,
      title: 'Free Shipping',
      description: 'Complimentary express delivery across orders over Rs. 15,000, sealed in reusable linen storage pouches.'
    },
    {
      Mark: DispatchMark,
      title: 'Fast Dispatch',
      description: 'Same-day or next-business-day dispatch from stock so every order arrives promptly without delay.'
    },
    {
      Mark: CraftMark,
      title: 'Tailored Craftsmanship',
      description: 'Constructed with 55cm deep elastic fitted walls, invisible quilt zippers, and reinforced double hems.'
    },
    {
      Mark: FibreMark,
      title: '100% Natural Fibres',
      description: 'Woven exclusively from pure French flax linen, long-staple organic cotton, and heavyweight cotton corduroy.'
    }
  ];

  return (
    <section className="w-full bg-white py-16 border-b border-[#C8BAAF] font-grotesque">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2C1F16]/65 block mb-1">
            Our Standard
          </span>
          <h3 className="font-awesome text-2xl sm:text-3xl text-[#2C1F16] font-normal tracking-normal">
            Practical Craft for Everyday Rest
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map(({ Mark, title, description }, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Mark />
              </div>
              <h4 className="font-awesome text-lg text-[#2C1F16] font-normal mb-1.5 tracking-normal">
                {title}
              </h4>
              <p className="text-xs text-[#2C1F16]/75 font-grotesque leading-relaxed max-w-xs">
                {description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
