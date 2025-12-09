
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect, useRef } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick, cartCount, onOpenCart, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  
  // New state for the dropdown menu (now on right)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Close menu when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setMenuOpen(false);
        }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
        window.removeEventListener('scroll', handleScroll);
        document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>, item: string) => {
    e.preventDefault();
    setMenuOpen(false);
    
    if (item === 'Visuals') {
        onNavClick(e, 'visuals');
    } else if (item === 'View Orders') {
        onNavClick(e, 'orders');
    } else if (item === 'Reporting') {
        onNavClick(e, 'reporting');
    } else if (item === 'Doors') {
        onNavClick(e, 'doors');
    } else if (item === 'Brands') {
        onNavClick(e, 'home'); // Brands redirects to the main grid (Hero)
    } else {
        // Fallback for items that don't have simulated pages yet
        onNavClick(e, 'home'); 
    }
  };

  // Determine text color based on state - always dark for light background hero
  const textColorClass = 'text-[#2C2A26]';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
          scrolled ? 'bg-[#F5F2EB]/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 flex items-center justify-end">
          
          {/* Right Side: Dropdown Menu */}
          <div className="flex items-center gap-8">
              <div className="relative" ref={menuRef}>
                 <button 
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`flex items-center gap-2 focus:outline-none hover:opacity-60 transition-opacity ${textColorClass}`}
                 >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                    <span className="hidden lg:inline text-sm font-medium uppercase tracking-widest">Menu</span>
                 </button>

                 {/* Dropdown Content - Aligned to Right */}
                 <div className={`absolute top-full right-0 mt-6 w-64 bg-[#F5F2EB] border border-[#D6D1C7] shadow-xl flex flex-col transition-all duration-300 origin-top-right z-50 ${menuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                    {['Brands', 'Seasons', 'Doors', 'View Orders', 'Reporting', 'Visuals', 'Users', 'Request Weekly Report'].map((item) => (
                        <button
                           key={item} 
                           onClick={(e) => handleMenuClick(e, item)}
                           className="block w-full text-left px-8 py-5 text-sm font-medium uppercase tracking-widest text-[#5D5A53] hover:bg-[#EBE7DE] hover:text-[#2C2A26] transition-colors border-b border-[#D6D1C7]/30 last:border-0"
                        >
                            {item}
                        </button>
                    ))}
                    <button 
                        onClick={() => {
                            setMenuOpen(false);
                            onLogout();
                        }}
                        className="block w-full text-left px-8 py-5 text-sm font-medium uppercase tracking-widest text-[#A8A29E] hover:bg-[#EBE7DE] hover:text-[#2C2A26] transition-colors border-t border-[#D6D1C7]"
                    >
                        Log Out
                    </button>
                 </div>
              </div>
          </div>
          
        </div>
      </nav>
    </>
  );
};

export default Navbar;
