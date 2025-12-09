
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// The Bottega Image from the Hero section (Image 5)
const MASTER_IMAGE = 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=2000';

// Sorted by Aspect Ratio (Smallest/Vertical to Largest/Horizontal)
// 9:16 (0.56) -> 2:3 (0.66) -> 1:1 (1.0) -> 5:4 (1.25) -> 16:9 (1.77)
const PRINT_FORMATS = [
  { id: 1, ratioName: '9:16', aspect: 'aspect-[9/16]', dimensions: '1080 x 1920 px' },
  { id: 2, ratioName: '2:3', aspect: 'aspect-[2/3]', dimensions: '2400 x 3600 px' },
  { id: 3, ratioName: '1:1', aspect: 'aspect-square', dimensions: '2000 x 2000 px' },
  { id: 4, ratioName: '5:4', aspect: 'aspect-[5/4]', dimensions: '2500 x 2000 px' },
  { id: 5, ratioName: '16:9', aspect: 'aspect-video', dimensions: '3840 x 2160 px' },
];

interface BottegaOrderingProps {
    onOrderClick: (image: string) => void;
}

const BottegaOrdering: React.FC<BottegaOrderingProps> = ({ onOrderClick }) => {
  return (
    <div className="min-h-screen bg-[#F5F2EB] pt-32 pb-24 px-6 md:px-12 animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif text-[#2C2A26] mb-6">Bottega Veneta</h1>
        </div>

        {/* Visual Display */}
        <div className="mb-20">
             <div className="flex items-center gap-4 mb-6 border-b border-[#D6D1C7] pb-2">
                <h2 className="text-xl font-serif text-[#2C2A26]">Asset</h2>
                <span className="text-xs uppercase tracking-widest text-[#A8A29E]">REF: BV_WIN26_LX_04</span>
             </div>
             <div className="w-full h-80 md:h-[500px] overflow-hidden relative bg-[#EBE7DE]">
                 <img src={MASTER_IMAGE} alt="Bottega Veneta Visual" className="w-full h-full object-cover object-center" />
             </div>
        </div>

        {/* Formats Grid */}
        <div className="flex items-center gap-4 mb-8 border-b border-[#D6D1C7] pb-2">
            <h2 className="text-xl font-serif text-[#2C2A26]">Available Formats</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-8 gap-y-12">
            {PRINT_FORMATS.map((format) => (
                <div key={format.id} className="group flex flex-col">
                    {/* Image Container with specific aspect ratio */}
                    <div className={`relative w-full ${format.aspect} bg-white border border-[#D6D1C7] overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-500 mb-6`}>
                        <img 
                            src={MASTER_IMAGE} 
                            alt={format.dimensions} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        {/* Crop Overlay hint */}
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 group-hover:ring-black/10 transition-colors"></div>
                    </div>
                    
                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                            <h3 className="font-serif text-lg text-[#2C2A26]">{format.dimensions}</h3>
                            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#2C2A26] text-white px-2 py-1">{format.ratioName}</span>
                        </div>
                        
                        <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#A8A29E] font-bold">Size Needed</label>
                            <input 
                                type="text" 
                                placeholder="Enter dimensions..."
                                className="w-full bg-transparent border-b border-[#D6D1C7] py-1 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26] transition-colors placeholder-[#A8A29E]/50"
                            />
                        </div>

                        <div className="mt-2">
                            <button 
                                onClick={() => onOrderClick(MASTER_IMAGE)}
                                className="w-full py-3 bg-[#2C2A26] text-[#F5F2EB] uppercase text-[9px] font-bold tracking-widest hover:bg-[#433E38] transition-colors"
                            >
                                Order
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default BottegaOrdering;
