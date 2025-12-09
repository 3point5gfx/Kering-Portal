
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';

interface VisualOrderingSystemProps {
  initialImage?: string;
  initialBrand?: string;
}

// Map of brand names to their specific master asset URLs (Sunglasses/Default)
const BRAND_ASSETS: Record<string, string> = {
    'Ray-Ban': 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=2000',
    'Chloe': 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=2000',
    'Gucci': 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=2000',
    'Balenciaga': 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=2000',
    'Puma': 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=2000',
    'Bottega Veneta': 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=2000',
};

// Map of brand names to Optical/Clear glass assets
const OPTICAL_ASSETS: Record<string, string> = {
    'Ray-Ban': 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&q=80&w=2000',
    'Chloe': 'https://images.unsplash.com/photo-1562916174-a052309e3e33?auto=format&fit=crop&q=80&w=2000',
    'Gucci': 'https://images.unsplash.com/photo-1560882471-483a22830a8e?auto=format&fit=crop&q=80&w=2000',
    'Balenciaga': 'https://images.unsplash.com/photo-1570222094114-28a9d88a27e6?auto=format&fit=crop&q=80&w=2000',
    'Puma': 'https://images.unsplash.com/photo-1534030347209-7147fd9e7970?auto=format&fit=crop&q=80&w=2000',
    'Bottega Veneta': 'https://images.unsplash.com/photo-1548866555-d8a280b2a7bd?auto=format&fit=crop&q=80&w=2000',
};

const VisualOrderingSystem: React.FC<VisualOrderingSystemProps> = ({ initialImage, initialBrand }) => {
  // Mock state for the form matching the screenshot
  const [formData, setFormData] = useState({
    visualName: '',
    description: '',
    location: '',
    hideDate: '03/15/26',
    showDate: '09/16/25',
    expDate: '03/15/26',
    brand: initialBrand || 'Ray-Ban',
    gender: "Men's",
    visualSeason: 'Fall / Winter 2025',
    category: 'Model',
    fileName: initialBrand 
        ? `${initialBrand.replace(/\s+/g, '')}_Campaign_Visual.jpg`
        : 'RayBan_EN_DIG_Campaign_Visual.jpg'
  });

  // State for Drag and Drop Image - Use prop if available, else default to Ray-Ban image
  const [mainImage, setMainImage] = useState(initialImage || BRAND_ASSETS['Ray-Ban']);
  const [isDragging, setIsDragging] = useState(false);
  
  // State for Digital Optical Toggle
  const [isOptical, setIsOptical] = useState(false);

  // Effect to update image if initialImage/initialBrand props change (e.g. navigation)
  useEffect(() => {
    if (initialImage) setMainImage(initialImage);
    if (initialBrand) {
        setFormData(prev => ({
            ...prev,
            brand: initialBrand,
            fileName: `${initialBrand.replace(/\s+/g, '')}_Campaign_Visual.jpg`
        }));
        // Reset optical state on new nav
        setIsOptical(false);
    }
  }, [initialImage, initialBrand]);

  const handleBrandChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newBrand = e.target.value;
    
    // Determine which asset to show based on current Optical state
    const newImage = isOptical 
        ? (OPTICAL_ASSETS[newBrand] || OPTICAL_ASSETS['Ray-Ban'])
        : (BRAND_ASSETS[newBrand] || BRAND_ASSETS['Ray-Ban']);
    
    // Update form data and swap the image
    setFormData({
        ...formData,
        brand: newBrand,
        fileName: `${newBrand.replace(/\s+/g, '')}_${isOptical ? 'Optical' : 'Campaign'}_Visual.jpg`
    });
    setMainImage(newImage);
  };

  const handleOpticalToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setIsOptical(checked);

    // Swap image based on toggle
    const newImage = checked
        ? (OPTICAL_ASSETS[formData.brand] || OPTICAL_ASSETS['Ray-Ban'])
        : (BRAND_ASSETS[formData.brand] || BRAND_ASSETS['Ray-Ban']);
    
    setMainImage(newImage);
    setFormData(prev => ({
        ...prev,
        fileName: `${prev.brand.replace(/\s+/g, '')}_${checked ? 'Optical' : 'Campaign'}_Visual.jpg`
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setMainImage(event.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] pt-28 pb-12 px-4 font-sans text-[#2C2A26]">
      <div className="max-w-[1920px] mx-auto animate-fade-in-up">
        
        {/* Header Bar */}
        <div className="flex items-baseline gap-4 mb-3 pl-1">
           <h2 className="text-2xl font-normal text-[#5D5A53] uppercase tracking-wide">Current Visuals</h2>
           <div className="flex items-baseline gap-2">
             <span className="text-lg font-bold text-[#2C2A26]">1 - 41 of 41</span>
             <span className="text-[10px] font-bold uppercase tracking-widest text-[#A8A29E]">RECORDS</span>
           </div>
        </div>

        {/* Find By / Filter Section */}
        <div className="bg-[#EBE7DE] p-4 border-t border-b border-[#D6D1C7] mb-6">
           <div className="text-[10px] font-bold uppercase tracking-widest text-[#5D5A53] mb-2">Find By</div>
           <div className="flex flex-col xl:flex-row gap-6 items-end justify-between">
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 flex-1 w-full">
                <div className="space-y-1">
                    <label className="text-[10px] text-[#5D5A53] uppercase tracking-widest font-bold">Brand::</label>
                    <select 
                        className="w-full bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none focus:border-[#2C2A26] text-[#2C2A26] rounded-sm"
                        value={formData.brand}
                        onChange={handleBrandChange}
                    >
                        <option>Ray-Ban</option>
                        <option>Chloe</option>
                        <option>Gucci</option>
                        <option>Balenciaga</option>
                        <option>Puma</option>
                        <option>Bottega Veneta</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] text-[#5D5A53] uppercase tracking-widest font-bold">Gender::</label>
                    <select className="w-full bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none focus:border-[#2C2A26] text-[#2C2A26] rounded-sm">
                        <option>Women's</option>
                        <option>Men's</option>
                        <option>Unisex</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] text-[#5D5A53] uppercase tracking-widest font-bold">Visual Season</label>
                    <select className="w-full bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none focus:border-[#2C2A26] text-[#2C2A26] rounded-sm">
                        <option>Fall / Winter 2025</option>
                        <option>Spring / Summer 2026</option>
                    </select>
                </div>

                <div className="space-y-1 md:col-span-1">
                    <label className="text-[10px] text-[#5D5A53] uppercase tracking-widest font-bold">Visual Name:</label>
                    <input 
                        type="text" 
                        value={formData.visualName}
                        onChange={(e) => setFormData({...formData, visualName: e.target.value})}
                        className="w-full bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none focus:border-[#2C2A26] rounded-sm"
                    />
                </div>

                <div className="flex gap-4 items-center h-8 mb-1">
                    <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#5D5A53] font-bold cursor-pointer">
                        Digital Optical 
                        <input 
                            type="checkbox" 
                            className="accent-[#2C2A26] w-4 h-4 rounded-sm border-gray-300" 
                            checked={isOptical}
                            onChange={handleOpticalToggle}
                        /> 
                    </label>
                    <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#5D5A53] font-bold cursor-pointer">
                        Sun 
                        <input 
                            type="checkbox" 
                            className="accent-[#2C2A26] w-4 h-4 rounded-sm border-gray-300" 
                            checked={!isOptical}
                            onChange={(e) => handleOpticalToggle({ target: { checked: !e.target.checked } } as any)}
                        />
                    </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 w-full md:w-auto">
                 <button className="flex-1 md:flex-none bg-[#D6D1C7] hover:bg-[#C2BDB3] text-[#2C2A26] px-8 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors shadow-sm">
                    Search
                 </button>
                 <button className="flex-1 md:flex-none bg-[#D6D1C7] hover:bg-[#C2BDB3] text-[#2C2A26] px-8 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors shadow-sm">
                    Clear Filter
                 </button>
              </div>

           </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row border-t border-[#D6D1C7]">
           
           {/* Left Form Column */}
           <div className="flex-1 pt-6 pr-0 lg:pr-8 space-y-6">
              <div className="border-b border-[#EBE7DE] pb-2">
                  <span className="text-base text-[#5D5A53]">Brand - {formData.brand} -</span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center">
                    <label className="w-24 text-xs font-normal text-[#5D5A53]">Description</label>
                    <input 
                        type="text" 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none focus:border-[#2C2A26] rounded-sm"
                    />
                </div>
              </div>

              <div className="space-y-1">
                 <input 
                    type="text" 
                    value={formData.fileName}
                    readOnly
                    className="w-full bg-white border border-[#D6D1C7] h-8 px-2 text-sm font-bold text-[#2C2A26] outline-none rounded-sm"
                 />
              </div>

              {/* Two Column Grid for small controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                
                {/* Col 1 */}
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <label className="text-sm font-bold text-[#5D5A53]">Size Type</label>
                        <div className="flex items-center gap-4">
                            <label className="flex items-center gap-1 text-sm"><input type="radio" name="sizeType" defaultChecked className="accent-[#2C2A26]" /> Variable Size</label>
                            <label className="flex items-center gap-1 text-sm"><input type="radio" name="sizeType" className="accent-[#2C2A26]" /> Fixed Size</label>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="w-16 text-sm font-bold text-[#5D5A53]">Gender</label>
                        <select className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none rounded-sm" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                            <option>Men's</option>
                            <option>Women's</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="w-16 text-sm font-bold text-[#5D5A53]">Location</label>
                        <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none rounded-sm" />
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="text-sm font-bold text-[#5D5A53]">VIS_KER_000934</label>
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="w-24 text-sm font-bold text-[#5D5A53]">Visual Season</label>
                        <select className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none rounded-sm" value={formData.visualSeason} onChange={e => setFormData({...formData, visualSeason: e.target.value})}>
                            <option>Fall / Winter 2025</option>
                        </select>
                    </div>
                </div>

                {/* Col 2 */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <label className="w-24 text-sm font-bold text-[#5D5A53]">Visual Type</label>
                        <select className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none rounded-sm">
                            <option></option>
                            <option>Primary</option>
                            <option>Secondary</option>
                            <option>Triciary</option>
                            <option>Quatemary</option>
                            <option>Logo</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="w-24 text-sm font-bold text-[#5D5A53]">Category</label>
                        <select className="flex-1 bg-white border border-[#D6D1C7] h-8 px-2 text-sm outline-none rounded-sm" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                            <option>Model</option>
                            <option>Model + Packshot</option>
                        </select>
                    </div>
                </div>
              </div>
              
              {/* Checkboxes and Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 pt-4">
                 <div className="flex flex-col gap-2 items-end pr-8">
                    <label className="flex items-center gap-2 text-sm text-[#5D5A53]">Digital Asset: <input type="checkbox" defaultChecked className="accent-[#2C2A26] w-4 h-4 rounded-sm" /></label>
                    <label className="flex items-center gap-2 text-sm text-[#5D5A53]">Logo: <input type="checkbox" defaultChecked className="accent-[#2C2A26] w-4 h-4 rounded-sm" /></label>
                    <label className="flex items-center gap-2 text-sm text-[#5D5A53] mt-4">Optical: <input type="checkbox" checked={isOptical} readOnly className="accent-[#2C2A26] w-4 h-4 rounded-sm" /></label>
                    <label className="flex items-center gap-2 text-sm text-[#5D5A53]">Sun: <input type="checkbox" checked={!isOptical} readOnly className="accent-[#2C2A26] w-4 h-4 rounded-sm" /></label>
                 </div>

                 <div className="flex flex-col gap-2">
                    <div className="text-center text-sm text-[#5D5A53] mb-1">Image Size Pixels</div>
                    <div className="text-center font-bold text-lg mb-2">833 X 471</div>
                    <div className="text-center text-sm text-[#5D5A53] mb-1">Image Size kb</div>
                    <div className="text-center font-bold text-lg mb-2">84.17</div>

                    <div className="flex items-center gap-2 justify-end">
                        <label className="text-sm font-bold text-[#5D5A53]">Status</label>
                        <input type="text" value="Current" readOnly className="w-32 bg-white border border-[#D6D1C7] h-7 px-2 text-sm rounded-sm" />
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                        <label className="text-sm font-bold text-[#5D5A53]">Hide Date</label>
                        <input type="text" value={formData.hideDate} readOnly className="w-32 bg-white border border-[#D6D1C7] h-7 px-2 text-sm rounded-sm" />
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                        <label className="text-sm font-bold text-[#5D5A53]">Show Date:</label>
                        <input type="text" value={formData.showDate} readOnly className="w-32 bg-white border border-[#D6D1C7] h-7 px-2 text-sm rounded-sm" />
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                        <label className="text-sm font-bold text-[#5D5A53]">Exp Date:</label>
                        <input type="text" value={formData.expDate} readOnly className="w-32 bg-white border border-[#D6D1C7] h-7 px-2 text-sm rounded-sm" />
                    </div>
                 </div>
              </div>

           </div>

           {/* Right Image & Actions Column */}
           <div className="w-full lg:w-5/12 xl:w-[600px] flex gap-2 pt-6 pl-0 lg:pl-6">
                {/* Main Composite Image Area - STRICT SQUARE RATIO */}
                <div className="flex-1 border border-[#D6D1C7] bg-[#F5F2EB] aspect-square relative">
                    {/* Full Image - DRAGGABLE ZONE */}
                    <div 
                        className={`w-full h-full overflow-hidden transition-all duration-300 bg-[#EBE7DE] ${isDragging ? 'border-4 border-dashed border-[#2C2A26] bg-[#2C2A26]/10' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <img 
                            src={mainImage} 
                            alt="Visual"
                            className="w-full h-full object-cover" 
                        />
                        {isDragging && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
                                <span className="text-white font-bold uppercase tracking-widest text-sm border-2 border-white px-4 py-2">Drop Image Here</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Vertical Sidebar Actions */}
                <div className="w-14 sm:w-16 flex flex-col gap-3">
                    <button className="flex flex-col items-center justify-center p-2 border border-[#D6D1C7] rounded-lg bg-white hover:bg-gray-50 transition-colors group">
                        <span className="text-[10px] mb-1 text-gray-600">Edit</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-orange-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                    </button>

                    <button className="flex flex-col items-center justify-center p-2 border border-[#D6D1C7] rounded-lg bg-white hover:bg-gray-50 transition-colors">
                        <div className="w-full border-b border-gray-200 text-center text-[10px] text-gray-500 mb-1 leading-none pb-1">- Crops</div>
                        <div className="flex gap-1 text-[10px] text-blue-500 items-center">
                             View
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                             </svg>
                        </div>
                    </button>

                     <button className="flex flex-col items-center justify-center p-2 border border-[#D6D1C7] rounded-lg bg-white hover:bg-gray-50 transition-colors">
                        <span className="text-[10px] mb-1 text-gray-600">Log</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-purple-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                    </button>

                    <button className="flex flex-col items-center justify-center p-2 border border-[#D6D1C7] rounded-lg bg-white hover:bg-gray-50 transition-colors">
                        <span className="text-[10px] mb-1 text-gray-600">Dupe</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                        </svg>
                    </button>

                     <button className="flex flex-col items-center justify-center p-2 border border-[#D6D1C7] rounded-lg bg-white hover:bg-gray-50 transition-colors">
                        <span className="text-[10px] mb-1 text-gray-600">Expire</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                        </svg>
                    </button>
                </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default VisualOrderingSystem;
