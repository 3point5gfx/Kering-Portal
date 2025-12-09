
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// Mock Data with Reference IDs linking to Visual Assets
const REPORT_DATA = [
  { id: 'VISORD1011124', reference: 'GC_SPR23_EXT_01', brand: 'Gucci', doorName: 'Bright Eyes Inc', orderedBy: 'Dayna', territory: 'NY/NJ', type: 'Store', media: 'Perforated Window Cling for Exterior Installation', season: 'Spring / Summer 2023', orderDate: '6/6/2023', approval: '06/16/23', shipDate: '06/22/23', visordStatus: 'Approved', orderStatus: 'Shipped - Install Complete', total: '$941.25' },
  { id: 'VISORD1011140', reference: 'GC_SPR23_DUR_02', brand: 'Gucci', doorName: 'Houston Optic Pllc', orderedBy: 'Danielle', territory: 'Central South', type: 'Store', media: 'Duratrans', season: 'Spring / Summer 2023', orderDate: '6/8/2023', approval: '06/16/23', shipDate: '06/22/23', visordStatus: 'Approved', orderStatus: 'Shipped - Complete', total: '$294.15' },
  { id: 'VISORD1011141', reference: 'GC_SPR23_DUR_02', brand: 'Gucci', doorName: 'Houston Optic Pllc', orderedBy: 'Danielle', territory: 'Central South', type: 'Store', media: 'Duratrans', season: 'Spring / Summer 2023', orderDate: '6/8/2023', approval: '06/16/23', shipDate: '06/22/23', visordStatus: 'Approved', orderStatus: 'Shipped - Complete', total: '$294.15' },
  { id: 'VISORD1011142', reference: 'GC_SPR23_DUR_02', brand: 'Gucci', doorName: 'Creekside Family', orderedBy: 'Danielle', territory: 'Central South', type: 'Store', media: 'Duratrans', season: '', orderDate: '6/8/2023', approval: '06/16/23', shipDate: '06/22/23', visordStatus: 'Approved', orderStatus: 'Shipped - Complete', total: '$175.00' },
  { id: 'VISORD1011148', reference: 'GC_SPR23_WIN_05', brand: 'Gucci', doorName: 'Germany Optometry', orderedBy: 'Luca Izzo', territory: 'LA/South West', type: 'Store', media: 'Opaque Window Cling for Exterior Installation', season: 'Spring / Summer 2023', orderDate: '6/10/2023', approval: '06/27/23', shipDate: '07/05/23', visordStatus: 'Approved', orderStatus: 'Shipped - Install Complete', total: '$741.88' },
  { id: 'VISORD1011149', reference: 'AL_SPR23_WIN_01', brand: 'Alexander McQueen', doorName: 'Germany Optometry', orderedBy: 'Luca Izzo', territory: 'LA/South West', type: 'Store', media: 'Opaque Window Cling for Exterior Installation', season: 'Spring / Summer 2023', orderDate: '6/10/2023', approval: '06/27/23', shipDate: '07/05/23', visordStatus: 'Approved', orderStatus: 'Shipped - Install Complete', total: '$766.88' },
  { id: 'VISORD1011152', reference: 'GC_SPR23_DUR_03', brand: 'Gucci', doorName: 'Lexor', orderedBy: 'Janine', territory: 'South East', type: 'Store', media: 'Duratrans', season: 'Spring / Summer 2023', orderDate: '6/11/2023', approval: '06/27/23', shipDate: '06/29/23', visordStatus: 'Approved', orderStatus: 'Shipped - Complete', total: '$175.00' },
  { id: 'VISORD1011153', reference: 'GC_SPR23_DUR_03', brand: 'Gucci', doorName: 'Lexor', orderedBy: 'Janine', territory: 'South East', type: 'Store', media: 'Duratrans', season: 'Spring / Summer 2023', orderDate: '6/11/2023', approval: '06/27/23', shipDate: '06/29/23', visordStatus: 'Approved', orderStatus: 'Shipped - Complete', total: '$175.00' },
];

const Reporting: React.FC = () => {
  const handleRequestExcel = () => {
    // Define headers matching the table
    const headers = [
      'Visual Order #', 'Reference', 'Brand', 'Door Name', 'Ordered By', 'Territory', 
      'Order Type', 'Media', 'Season', 'Order Date', 'Approval', 
      'Ship Date', 'Visord Status', 'Order Status', 'Total'
    ];

    // Convert data to CSV format
    const csvRows = [
      headers.join(','), // Header row
      ...REPORT_DATA.map(row => {
        return [
          row.id,
          row.reference,
          row.brand,
          `"${row.doorName}"`, // Quote to handle potential commas
          row.orderedBy,
          row.territory,
          row.type,
          `"${row.media}"`,
          row.season,
          row.orderDate,
          row.approval,
          row.shipDate,
          row.visordStatus,
          row.orderStatus,
          `"${row.total}"`
        ].join(',');
      })
    ].join('\n');

    // Create a blob and trigger download
    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Kering_Visual_Orders_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] pt-32 pb-12 px-4 font-sans text-[#2C2A26] animate-fade-in-up">
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col mb-6">
           <h1 className="text-2xl font-normal text-[#5D5A53] uppercase tracking-wide mb-2">Reporting</h1>
           <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                 <span className="text-lg font-bold text-[#2C2A26]">1 - {REPORT_DATA.length} of {REPORT_DATA.length}</span>
                 <span className="text-sm text-[#5D5A53]">Records</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                 <button 
                    onClick={handleRequestExcel}
                    className="flex-1 lg:flex-none bg-[#6B7280] text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 text-xs font-bold uppercase hover:bg-gray-600 transition-colors whitespace-nowrap"
                 >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    Request Excel
                 </button>
                 <button className="flex-1 lg:flex-none bg-black text-white px-6 py-2 rounded-md text-sm font-bold hover:bg-gray-800 transition-colors">
                    Search
                 </button>
                 <button className="flex-1 lg:flex-none bg-black text-white px-6 py-2 rounded-md text-sm font-bold hover:bg-gray-800 transition-colors">
                    Clear Filter
                 </button>
              </div>
           </div>
        </div>

        {/* Filter Row & Table Container */}
        <div className="bg-white border border-[#D6D1C7] rounded-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    {/* Filter Inputs Row */}
                    <tr className="bg-[#EBE7DE] border-b border-[#D6D1C7]">
                        <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Visual Order #</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Reference</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Brand</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>Gucci</option>
                                <option>Alexander McQueen</option>
                                <option>Chloe</option>
                                <option>Lindberg</option>
                                <option>Puma</option>
                                <option>Montblanc</option>
                                <option>Saint Laurent</option>
                                <option>Bottega Veneta</option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[180px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Door Name</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Ordered By</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Territory</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>Central CA</option>
                                <option>Central Plains</option>
                                <option>Great Lakes</option>
                                <option>Key Accounts</option>
                                <option>LA Metro</option>
                                <option>Miami Metro</option>
                                <option>Mid-Atlantic</option>
                                <option>Midwest</option>
                                <option>New England</option>
                                <option>Northeast</option>
                                <option>Northern FL</option>
                                <option>Northern Texas</option>
                                <option>Northwest</option>
                                <option>MYC Metro</option>
                                <option>Southeast</option>
                                <option>Southern CA</option>
                                <option>Southern Coastal</option>
                                <option>Southern Texas</option>
                                <option>Southwest</option>
                            </select>
                        </th>
                         <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Order Type</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>Store</option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[200px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Media</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>Store</option>
                                <option>Digital</option>
                                <option>Video</option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Season</label>
                             <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>SS26</option>
                                <option>FW26</option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Order Date</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Approval</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Ship Date</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                         <th className="p-2 min-w-[120px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Visord Status</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                         <th className="p-2 min-w-[150px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Order Status</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[100px] align-top"></th>
                    </tr>

                    {/* Table Headers */}
                    <tr className="bg-[#F9F8F6] text-[10px] font-bold text-[#5D5A53] border-b border-[#D6D1C7]">
                        <th className="p-3">Visual Order #</th>
                        <th className="p-3">Reference</th>
                        <th className="p-3">Brand</th>
                        <th className="p-3">Door Name</th>
                        <th className="p-3">Ordered By</th>
                        <th className="p-3">Territory</th>
                        <th className="p-3">Order Type</th>
                        <th className="p-3">Media</th>
                        <th className="p-3">Season</th>
                        <th className="p-3">Order Date</th>
                        <th className="p-3">Approval</th>
                        <th className="p-3">Ship Date</th>
                        <th className="p-3 text-center">Visord STATUS</th>
                        <th className="p-3 text-center">Order Status</th>
                        <th className="p-3 text-right">Total</th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody className="text-sm text-[#2C2A26]">
                    {REPORT_DATA.map((row, idx) => (
                        <tr key={row.id} className={`border-b border-[#EBE7DE] hover:bg-[#F5F2EB] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                            <td className="p-3 font-medium">{row.id}</td>
                            <td className="p-3 font-mono text-xs text-[#5D5A53]">{row.reference}</td>
                            <td className="p-3">{row.brand}</td>
                            <td className="p-3">{row.doorName}</td>
                            <td className="p-3">{row.orderedBy}</td>
                            <td className="p-3">{row.territory}</td>
                            <td className="p-3">{row.type}</td>
                            <td className="p-3 text-xs leading-tight max-w-[200px]">{row.media}</td>
                            <td className="p-3">{row.season}</td>
                            <td className="p-3">{row.orderDate}</td>
                            <td className="p-3">{row.approval}</td>
                            <td className="p-3">{row.shipDate}</td>
                            <td className="p-3 text-center">
                                <span className="inline-block border border-gray-200 text-gray-700 text-[10px] font-bold px-2 py-1 rounded-sm min-w-[70px] bg-white">
                                    {row.visordStatus}
                                </span>
                            </td>
                            <td className="p-3 text-center">
                                <span className="inline-block border border-gray-200 text-gray-700 text-[10px] font-bold px-2 py-1 rounded-sm min-w-[120px] bg-white">
                                    {row.orderStatus}
                                </span>
                            </td>
                            <td className="p-3 text-right font-medium">{row.total}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

      </div>
    </div>
  );
};

export default Reporting;
