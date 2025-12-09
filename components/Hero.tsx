
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

interface HeroProps {
    onLinkClick?: (target: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onLinkClick }) => {
  return (
    <section className="relative w-full min-h-screen bg-[#CCBCA9] flex flex-col justify-between">
      
      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 pt-32 pb-10">
        <div className="animate-fade-in-up w-full md:w-auto flex flex-col items-center">
          <span className="block text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-[#2C2A26] mb-8 backdrop-blur-sm bg-[#2C2A26]/5 px-4 py-2 rounded-full mx-auto w-fit">
            Spring Collection 2026
          </span>
          
          {/* SVG Replacement for Kering Text */}
          <div className="w-full max-w-2xl mb-10 px-4">
              <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 544.2 183.8" xmlSpace="preserve" className="w-full h-auto text-[#2C2A26] fill-current drop-shadow-sm">
                <path d="M58.7,58.5c-5.7,0-9-1.8-13.4-7.8l-7.1-9.8c-3.6-4.9-7.1-7-14.8-7H7.8v24.6h-6V3.6h6v24.7H19c7.3,0,10.8-2.7,15.1-8.3 L46.5,3.6h7.6L40.7,21.1c-3.3,4.4-5.6,6.9-9.4,8.8V30c5.8,1.2,8.7,3.6,12.2,8.3l6.6,8.8c3.1,4.1,5.2,5.8,8.5,5.8h1.8l-0.6,5.6 L58.7,58.5z M104.9,58.5V3.6h47.7l0.7,5.6H111v18.8h40v6h-40v18.4h45.3l-1.1,6L104.9,58.5z M262.6,58.5c-5.6,0-9-1.8-13.3-7.8 l-3.7-5.2c-3.7-5.1-7.1-7.2-14.7-7.2h-18.7v20.2h-6V3.6h27.7c13.8,0,21.4,7.2,21.4,17.1c0,8-5.4,13-12.2,15.1v0.1 c3.2,1.2,5.5,3.7,7.9,6.9l3.3,4.4c3.1,4.1,5.2,5.8,8.6,5.8h1.8l-0.7,5.6L262.6,58.5z M233.8,9.2h-21.7v23.4h21.7 c8.7,0,14.9-4,14.9-11.7C248.7,13.3,242.3,9.2,233.8,9.2 M309.7,3.6h6v54.9h-6V3.6z M425.2,58.5l-50.8-46.4h-0.1v46.4h-6V3.6h5.6 l50.8,46.5h0.1V3.6h6v54.9H425.2z M515,60.1c-26.4,0-38.5-13.6-38.5-29.2c0-15.8,12.3-28.9,37.3-28.9c9,0,17.9,1.8,25.9,5.1v6.3 c-7.8-3.6-16.8-5.8-26-5.8C493,7.6,483,18.2,483,31.1c0,13.1,10.6,23.5,31.9,23.5c8.5,0,16.4-1.9,21.4-4.2V36.7h-22.8l0.7-5.6h28.2 v23C535.4,57.7,525.7,60.1,515,60.1"/>
                <path d="M265,111c0,1.6,0.9,0.3,3,0.3c2.2,0,3,1.4,3-0.3c0-1.6-1.3-3-3-3C266.4,108.1,265,109.4,265,111"/>
                <path d="M283.5,111c0,1.6-0.9,0.3-3,0.3c-2.2,0-3,1.4-3-0.3c0-1.6,1.3-3,3-3C282.2,108.1,283.5,109.4,283.5,111"/>
                <path d="M274.3,114.9c0.8,0,1.4,0.4,1.4,1.6c0,1.2-0.8,3.3-1.4,3.3c-0.6,0-1.4-2.2-1.4-3.3S273.5,114.9,274.3,114.9"/>
                <path d="M274.3,134.7c2.4,0.9,5.1,1.7,8.1,2.1c-0.8,0.8-1.6,1.7-2.3,2.5c-2.2,2.5-4.1,5-5.7,7.4c-1.6-2.5-3.5-4.9-5.7-7.4 c-0.7-0.8-1.5-1.7-2.3-2.5C269.2,136.4,271.9,135.6,274.3,134.7 M274.3,180c-5.6,0-5.3-9.8-5.3-9.9c0-6.2,1.5-12.5,5.3-18.8 c3.7,6.3,5.2,12.6,5.3,18.8C279.6,170.3,279.9,180,274.3,180 M274.3,97.3c0,0,10-0.4,15.4,4.8c2.5,2.4,3.7,5.7,3.7,9.7 c0,4.4-2.8,9.7-7.7,13.5c-3.2,2.5-7,4.8-11.3,6.5c-4.3-1.7-8.1-4-11.3-6.5c-4.9-3.8-7.7-9.2-7.7-13.5c0-4,1.2-7.3,3.7-9.7 C264.3,96.8,274.3,97.3,274.3,97.3 M288.1,134.8c6.3-5.8,14-11.5,23.1-17.1c17.3-10.6,34.7-17.7,40.7-20.1 c-0.7,2.7-2.3,7.5-5.8,12.8c-4.9,7.4-14.8,17.2-33.5,21.9C304,134.4,295.6,135.2,288.1,134.8 M236,132.3 c-18.8-4.6-28.6-14.5-33.5-21.9c-3.5-5.3-5.1-10.1-5.8-12.8c6,2.3,23.5,9.5,40.7,20.1c9.1,5.6,16.9,11.3,23.1,17.1 C253,135.2,244.6,134.4,236,132.3 M274.3,94.8c0,0-10.9-0.4-17,5.5c-3,2.9-4.5,6.6-4.5,11.4c0,5.2,3.2,11.1,8.7,15.4 c1.8,1.5,4.9,3.8,9.1,5.9c-2.2,0.6-4.4,1.1-6.7,1.4c-6.7-6.4-15.2-12.8-25.3-19c-21.4-13.1-43.1-21-43.4-21.1l-2-0.7l0.3,2.1 c0.1,0.3,1,7.6,6.7,16.1c5.2,7.8,15.5,18.1,35,23c11.1,2.7,20.3,3.2,27.8,2.5c1.3,1.3,2.5,2.6,3.7,3.8c2.4,2.7,4.5,5.3,6.2,8 c-3.9,6.9-5.5,13.7-5.6,20.7c0,0.3,0.2,7.2,2.9,10.1c1.4,1.5,2.4,1.9,4,1.9c1.6,0,2.7-0.4,4.1-1.9c2.7-2.9,2.9-9.8,2.9-10.1 c-0.1-7-1.7-13.8-5.6-20.7c1.8-2.7,3.8-5.3,6.2-8c1.1-1.3,2.4-2.6,3.7-3.8c7.5,0.8,16.7,0.3,27.8-2.5c19.5-4.8,29.9-15.1,35.1-23 c5.7-8.5,6.6-15.8,6.7-16.1l0.3-2.1l-2,0.7c-0.2,0.1-21.9,8-43.4,21.1c-10.1,6.2-18.6,12.5-25.3,19c-2.3-0.3-4.6-0.8-6.7-1.4 c4.2-2.1,7.2-4.5,9.1-5.9c5.6-4.3,8.7-10.2,8.7-15.4c0-4.8-1.4-8.5-4.5-11.4C285.2,94.5,274.3,94.8,274.3,94.8"/>
                <path d="M268.4,103.8c-4.5,0-6.8,3.3-6.8,7c0,5,4.7,11.7,12.7,14.5c8-2.8,12.7-9.5,12.7-14.5c0-3.8-2.3-7-6.8-7 c-3.8,0-5.8,2.5-5.9,2.6C274.2,106.3,272.2,103.8,268.4,103.8 M274.3,104.1c0,0,1.6-2.5,6.6-2.3c5.4,0.2,8.1,4.7,8.1,8.9 c0,6-5.8,13.7-14.7,16.1c-8.8-2.4-14.6-10.1-14.6-16.1c0-4.2,2.7-8.8,8.1-8.9C272.6,101.6,274.3,104.1,274.3,104.1"/>
              </svg>
          </div>

          <p className="max-w-lg mx-auto text-lg md:text-xl text-[#2C2A26] font-light leading-relaxed mb-12">
            Welcome, Melanie Longoria to the Kering Eyewear Visual Ordering System
          </p>
          
        </div>
      </div>

      {/* Hero Images - Grid of 3 Square Ratios */}
      <div className="relative z-0 w-full grid grid-cols-1 md:grid-cols-3 animate-fade-in-up animate-delay-200 mt-auto">
         {/* Image 1 - Ray Ban */}
         <div 
            className="aspect-square relative overflow-hidden group border-r border-[#F5F2EB]/20 cursor-pointer"
            onClick={() => onLinkClick && onLinkClick('rayban')}
         >
            <img 
                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1000"
                alt="Ray Ban Sunglasses"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Clickable Overlay Link */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <span 
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all z-10 group-hover:underline underline-offset-8 decoration-1"
                >
                    RayBan
                </span>
            </div>
         </div>
         {/* Image 2 - Fashion/Cat Eye - Chloe */}
         <div className="aspect-square relative overflow-hidden group border-r border-[#F5F2EB]/20">
            <img 
                src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=1000"
                alt="Fashion Sunglasses"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Clickable Overlay Link for Chloe */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <button 
                    onClick={() => onLinkClick && onLinkClick('chloe')}
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-10 hover:underline underline-offset-8 decoration-1"
                >
                    Chloe
                </button>
            </div>
         </div>
         {/* Image 3 - Classic/Designer - Balenciaga */}
         <div className="aspect-square relative overflow-hidden group">
            <img 
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1000"
                alt="Classic Sunglasses"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Clickable Overlay Link for Balenciaga */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <button 
                    onClick={() => onLinkClick && onLinkClick('balenciaga')}
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-10 hover:underline underline-offset-8 decoration-1"
                >
                    Balenciaga
                </button>
            </div>
         </div>

         {/* Image 4 - Puma (Under Ray Ban) */}
         <div className="aspect-square relative overflow-hidden group border-r border-t border-[#F5F2EB]/20">
            <img 
                src="https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=1000"
                alt="Summer Collection"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
             {/* Clickable Overlay Link for Puma */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <button 
                    onClick={() => onLinkClick && onLinkClick('puma')}
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-10 hover:underline underline-offset-8 decoration-1"
                >
                    Puma
                </button>
            </div>
         </div>
         {/* Image 5 - Modern Eyewear - Bottega Veneta */}
         <div className="aspect-square relative overflow-hidden group border-r border-t border-[#F5F2EB]/20">
            <img 
                src="https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Eyewear"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Clickable Overlay Link for Bottega Veneta */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <button 
                    onClick={() => onLinkClick && onLinkClick('bottega')}
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-10 hover:underline underline-offset-8 decoration-1 whitespace-nowrap"
                >
                    Bottega Veneta
                </button>
            </div>
         </div>
         {/* Image 6 - Luxury Frames - Gucci */}
         <div className="aspect-square relative overflow-hidden group border-t border-[#F5F2EB]/20">
            <img 
                src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury Frames"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Clickable Overlay Link for Gucci */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500">
                <button 
                    onClick={() => onLinkClick && onLinkClick('gucci')}
                    className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-serif text-2xl md:text-3xl tracking-widest drop-shadow-lg opacity-90 hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-10 hover:underline underline-offset-8 decoration-1"
                >
                    Gucci
                </button>
            </div>
         </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-[#F5F2EB] drop-shadow-md z-20 bg-black/20 backdrop-blur-md p-2 rounded-full pointer-events-none">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
