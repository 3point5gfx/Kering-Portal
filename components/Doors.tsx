
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// Mock Data for Doors
const DOORS_DATA = [
  { id: '1001', billTo: '9001', name: 'New Insight Eyecare', address: '123 Main St', city: 'Boston', state: 'MA', country: 'USA', territory: 'New England', ba: 'Austin', allBoxes: 'Yes', floorplans: 'View', lastOrder: '3/20/2025' },
  { id: '1002', billTo: '9002', name: 'The Tuni Apparel Group', address: '456 Fashion Ave', city: 'Miami', state: 'FL', country: 'USA', territory: 'Northern FL', ba: 'Meg', allBoxes: 'No', floorplans: 'View', lastOrder: '3/24/2025' },
  { id: '1003', billTo: '9003', name: 'Uptown Eyecare', address: '789 Uptown Blvd', city: 'Orlando', state: 'FL', country: 'USA', territory: 'Northern FL', ba: 'Meg', allBoxes: 'Yes', floorplans: 'View', lastOrder: '3/25/2025' },
];

const Doors: React.FC = () => {
  const handleExport = () => {
    // Export as JSON for third-party integration
    const jsonString = JSON.stringify(DOORS_DATA, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'doors_data_export.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] pt-32 pb-12 px-4 font-sans text-[#2C2A26] animate-fade-in-up">
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col mb-6 gap-4">
           <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
               <h1 className="text-2xl font-normal text-[#5D5A53] tracking-wide">Door List</h1>
               <div className="flex items-center gap-4">
                   <span className="text-2xl font-bold text-[#2C2A26]">{DOORS_DATA.length} - Doors</span>
                   <button className="bg-black text-white px-6 py-2 rounded-md text-sm font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 whitespace-nowrap">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                     </svg>
                     Add Door
                   </button>
               </div>
           </div>
           
           <div className="flex flex-wrap items-center gap-3 sm:self-end">
               <button 
                  onClick={handleExport}
                  className="flex-1 sm:flex-none bg-[#6B7280] text-white px-8 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors shadow-sm whitespace-nowrap hover:bg-gray-600 flex items-center justify-center gap-2"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
                  </svg>
                  Export JSON
               </button>
               <button className="flex-1 sm:flex-none bg-[#D6D1C7] hover:bg-[#C2BDB3] text-[#2C2A26] px-8 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors shadow-sm whitespace-nowrap">
                  Search
               </button>
               <button className="flex-1 sm:flex-none bg-[#D6D1C7] hover:bg-[#C2BDB3] text-[#2C2A26] px-8 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors shadow-sm whitespace-nowrap">
                  Clear Filter
               </button>
           </div>
        </div>

        {/* Filter Row & Table Container */}
        <div className="bg-white border border-[#D6D1C7] rounded-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1400px]">
                <thead>
                    {/* Filter Inputs Row */}
                    <tr className="bg-[#EBE7DE] border-b border-[#D6D1C7]">
                        <th className="p-2 min-w-[80px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Ship To #:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[80px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Bill to #</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[250px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Store Name:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[200px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Store Address:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[150px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Store City:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[80px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">State:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[80px] align-top">
                             {/* Country Filter - Not explicitly in screenshot filter list but in columns, leaving empty/spacer if needed or matching style */}
                        </th>
                         <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Territory:</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[150px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">BA:</label>
                             <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[80px] align-top text-center">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Allow Find All:</label>
                            <input type="checkbox" className="accent-[#2C2A26] w-4 h-4 mt-2" />
                        </th>
                         <th className="p-2 min-w-[80px] align-top"></th>
                        <th className="p-2 min-w-[100px] align-top"></th>
                    </tr>

                    {/* Table Headers */}
                    <tr className="bg-[#F9F8F6] text-[10px] font-bold text-[#5D5A53] border-b border-[#D6D1C7]">
                        <th className="p-3">Num</th>
                        <th className="p-3">Bill to #</th>
                        <th className="p-3">Store Name</th>
                        <th className="p-3">Store Address</th>
                        <th className="p-3">Store City</th>
                        <th className="p-3">State</th>
                        <th className="p-3">Country</th>
                        <th className="p-3">Territory</th>
                        <th className="p-3">Brand Ambassador</th>
                        <th className="p-3 text-center">All Boxes</th>
                        <th className="p-3 text-center">Site Surveys</th>
                        <th className="p-3 text-right">Last Order</th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody className="text-sm text-[#2C2A26]">
                    {DOORS_DATA.map((door, idx) => (
                        <tr key={door.id} className={`border-b border-[#EBE7DE] hover:bg-[#F5F2EB] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                            <td className="p-3 font-medium">{door.id}</td>
                            <td className="p-3 text-[#5D5A53]">{door.billTo}</td>
                            <td className="p-3 font-medium">{door.name}</td>
                            <td className="p-3 text-[#5D5A53]">{door.address}</td>
                            <td className="p-3 text-[#5D5A53]">{door.city}</td>
                            <td className="p-3">{door.state}</td>
                            <td className="p-3">{door.country}</td>
                            <td className="p-3">{door.territory}</td>
                            <td className="p-3">{door.ba}</td>
                            <td className="p-3 text-center">{door.allBoxes}</td>
                            <td className="p-3 text-center">
                                <button className="text-blue-600 hover:underline">{door.floorplans}</button>
                            </td>
                            <td className="p-3 text-right">{door.lastOrder}</td>
                        </tr>
                    ))}
                    {DOORS_DATA.length === 0 && (
                        <tr>
                            <td colSpan={12} className="p-8 text-center text-[#A8A29E]">No records found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>

      </div>
    </div>
  );
};

export default Doors;
