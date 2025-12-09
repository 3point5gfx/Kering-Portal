
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// Mock Data based on the screenshot/description
const ORDERS = [
  { id: 'ORD52189', duggalId: '', type: 'Store', doorName: 'New Insight Eyecare', submittedBy: '', ba: 'Austin', territory: 'New England', orderDate: '3/20/2025', approvalDate: '', shipDate: '', items: 3, installs: 3, total: '$1,503.33', status: 'DRAFT' },
  { id: 'ORD52195', duggalId: '', type: 'Store', doorName: 'The Tuni Apparel Group Inc.', submittedBy: '', ba: 'Meg', territory: 'Northern FL', orderDate: '3/24/2025', approvalDate: '', shipDate: '', items: 0, installs: 0, total: '', status: 'DRAFT' },
  { id: 'ORD52203', duggalId: '', type: 'Store', doorName: 'Uptown Eyecare', submittedBy: '', ba: 'Meg', territory: 'Northern FL', orderDate: '3/25/2025', approvalDate: '', shipDate: '', items: 1, installs: 1, total: '$302.36', status: 'DRAFT' },
  { id: 'ORD52206', duggalId: '', type: 'Store', doorName: 'The Eye Place', submittedBy: '', ba: 'Meg', territory: 'Northern FL', orderDate: '3/25/2025', approvalDate: '', shipDate: '', items: 1, installs: 1, total: '$217.76', status: 'DRAFT' },
  { id: 'ORD52214', duggalId: '', type: 'Store', doorName: 'St Johns Eye Associates Pa', submittedBy: '', ba: 'Meg', territory: 'Northern FL', orderDate: '3/27/2025', approvalDate: '', shipDate: '', items: 1, installs: 0, total: '$175.00', status: 'DRAFT' },
];

const ViewOrders: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F2EB] pt-32 pb-12 px-4 font-sans text-[#2C2A26] animate-fade-in-up">
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col mb-6">
           <h1 className="text-2xl font-normal text-[#5D5A53] uppercase tracking-wide mb-2">Orders</h1>
           <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                 <span className="text-lg font-bold text-[#2C2A26]">1 - 1067 of 1067</span>
                 <span className="text-sm text-[#5D5A53]">Orders</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                 <button className="flex-1 lg:flex-none bg-[#6B7280] text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 text-xs font-bold uppercase hover:bg-gray-600 transition-colors whitespace-nowrap">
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
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Order #:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[80px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Duggal #:</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[80px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Type</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option>Type</option>
                                <option>Store</option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[200px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Door Name</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Submitted By</label>
                            <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                            <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">BA</label>
                            <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[120px] align-top">
                             <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Territory</label>
                             <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                            </select>
                        </th>
                        <th className="p-2 min-w-[100px] align-top">
                             <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Order Date</label>
                             <input type="text" className="w-full h-8 border border-[#D6D1C7] px-2 text-sm outline-none focus:border-[#2C2A26]" />
                        </th>
                         <th className="p-2 min-w-[100px] align-top">
                             <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Hide Canceled</label>
                             <div className="h-8 flex items-center justify-center bg-white border border-[#D6D1C7]">
                                <input type="checkbox" defaultChecked className="accent-[#007AFF] w-4 h-4" />
                             </div>
                        </th>
                        <th className="p-2 min-w-[80px] align-top"></th>
                        <th className="p-2 min-w-[80px] align-top"></th>
                        <th className="p-2 min-w-[100px] align-top"></th>
                        <th className="p-2 min-w-[150px] align-top">
                             <label className="block text-[10px] uppercase tracking-widest text-[#5D5A53] mb-1">Status:</label>
                             <select className="w-full h-8 border border-[#D6D1C7] px-1 text-sm outline-none focus:border-[#2C2A26] bg-white">
                                <option></option>
                                <option>DRAFT</option>
                            </select>
                        </th>
                    </tr>

                    {/* Table Headers */}
                    <tr className="bg-[#F9F8F6] text-[10px] font-bold text-[#5D5A53] border-b border-[#D6D1C7]">
                        <th className="p-3">Order #</th>
                        <th className="p-3">Duggal #</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Door Name</th>
                        <th className="p-3">Submitted By</th>
                        <th className="p-3">BA</th>
                        <th className="p-3">Territory</th>
                        <th className="p-3">Order Date</th>
                        <th className="p-3">Approval Date</th>
                        <th className="p-3">Ship Date</th>
                        <th className="p-3 text-center">Items</th>
                        <th className="p-3 text-center">Installs</th>
                        <th className="p-3 text-right">Total</th>
                        <th className="p-3 text-center">STATUS</th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody className="text-sm text-[#2C2A26]">
                    {ORDERS.map((order, idx) => (
                        <tr key={order.id} className={`border-b border-[#EBE7DE] hover:bg-[#F5F2EB] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                            <td className="p-3 font-medium">{order.id}</td>
                            <td className="p-3">{order.duggalId}</td>
                            <td className="p-3"><span className="bg-[#D1FAE5] text-[#065F46] px-2 py-0.5 rounded-full text-xs font-bold">{order.type}</span></td>
                            <td className="p-3">{order.doorName}</td>
                            <td className="p-3">{order.submittedBy}</td>
                            <td className="p-3">{order.ba}</td>
                            <td className="p-3">{order.territory}</td>
                            <td className="p-3">{order.orderDate}</td>
                            <td className="p-3">{order.approvalDate}</td>
                            <td className="p-3">{order.shipDate}</td>
                            <td className="p-3 text-center">{order.items || ''}</td>
                            <td className="p-3 text-center">{order.installs || ''}</td>
                            <td className="p-3 text-right font-medium">{order.total}</td>
                            <td className="p-3 text-center">
                                <span className="inline-block bg-[#FEF9C3] text-[#854D0E] text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full border border-[#FEF08A] min-w-[80px]">
                                    {order.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

      </div>
    </div>
  );
};

export default ViewOrders;
