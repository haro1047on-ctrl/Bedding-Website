import React from 'react';
import { Leaf } from 'lucide-react';

export const QualityTrust: React.FC = () => {
  const trustPoints: Array<{
    iconImage?: string;
    isLeaf?: boolean;
    title: string;
    description: string;
  }> = [
    {
      iconImage: '/assets/sheetsociety-usps/free-shipping.png',
      title: 'Free Shipping',
      description: 'Enjoy complimentary express shipping on all orders over Rs. 15,000, delivered securely to your door.'
    },
    {
      iconImage: '/assets/sheetsociety-usps/fast-dispatch.png',
      title: 'Fast Dispatch',
      description: 'Same-day or next-business-day dispatch on in-stock orders packed in eco-friendly reusable pouches.'
    },
    {
      iconImage: '/assets/sheetsociety-usps/guarantee.png',
      title: 'Tailored Craftsmanship',
      description: 'Thoughtfully constructed with 17-inch deep pockets, invisible zippers, and pre-washed natural finishes.'
    },
    {
      isLeaf: true,
      title: '100% Natural Fibres',
      description: 'Woven exclusively from pure French flax linen, long-staple organic cotton, and heavyweight cotton corduroy.'
    }
  ];

  return (
    <section className="w-full bg-white py-16 border-b border-[#C8BAAF] font-grotesque">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2C1F16]/65 block mb-1">
            Why Loomhouse
          </span>
          <h3 className="font-awesome text-2xl sm:text-3xl text-[#2C1F16] font-normal">
            There's more to love
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 mb-4 flex items-center justify-center">
                {point.isLeaf ? (
                  <div className="w-12 h-12 rounded-full bg-[#EBDEC7] border border-[#C8BAAF] flex items-center justify-center text-[#2C1F16]">
                    <Leaf className="w-5 h-5 stroke-[1.5]" />
                  </div>
                ) : (
                  <img
                    src={point.iconImage}
                    alt={point.title}
                    className="max-h-14 max-w-14 object-contain"
                    loading="lazy"
                  />
                )}
              </div>
              <h4 className="font-awesome text-lg text-[#2C1F16] font-normal mb-1.5">
                {point.title}
              </h4>
              <p className="text-xs text-[#2C1F16]/75 font-grotesque leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
