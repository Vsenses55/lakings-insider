import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import svgPaths from "../../imports/svg-j40jpafphk";
import imgLogoWhite from "figma:asset/565011f0c92ee033210f2e9a9169872b17c5838a.png";
import SearchBar from "./SearchBar";
import NavDropdown from "./NavDropdown";
import { navSections } from "../data/navigation";

// Shared nav bar, search and mobile menu. Rendered as a fragment so the sticky
// bar stays a direct child of the full-height page wrapper.
export default function SiteHeader() {
  const [searchVisible, setSearchVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <>
      {/* Sticky Nav Bar */}
      <div className="bg-[#111] sticky top-0 flex items-center justify-center w-full h-[80px] z-50 px-4 md:px-8">
        <div className="flex items-center justify-between max-w-[1200px] w-full">
          <div className="flex items-center shrink-0 w-[160px] md:w-[218.276px]">
            <Link to="/" className="block h-[40px] md:h-[52px] relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="LA Kings Insider" className="absolute left-0 max-w-none size-full top-0" src={imgLogoWhite} />
              </div>
            </Link>
          </div>
          <div className="flex gap-[24px] md:gap-[48px] items-center justify-end">
            {/* Desktop: Nav Dropdowns */}
            <div className="hidden md:flex gap-[32px] md:gap-[58px] items-center">
              {navSections.map((section, index) => (
                <NavDropdown 
                  key={index}
                  label={section.label}
                  items={section.items}
                />
              ))}
            </div>
            
            {/* Mobile: Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-white hover:text-[#adadad] transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            
            {/* Search Icon */}
            <button 
              className="relative h-[17.534px] w-[16.045px] flex-shrink-0"
              onClick={() => setSearchVisible(!searchVisible)}
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0447 17.5338">
                <path d={svgPaths.p4188700} fill="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar Component - positioned below nav */}
      {searchVisible && (
        <div className="fixed top-[80px] left-0 w-full z-40">
          <SearchBar isOpen={searchVisible} onClose={() => setSearchVisible(false)} />
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-50 overflow-y-auto">
          {/* Header with X and Search */}
          <div className="bg-[#111] h-[68px] flex items-center justify-between px-4">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2 -ml-2"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <button 
              className="text-white p-2 -mr-2" 
              aria-label="Search"
              onClick={() => {
                setSearchVisible(true);
                setMobileMenuOpen(false);
              }}
            >
              <svg className="block h-[17.534px] w-[16.045px]" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0447 17.5338">
                <path d={svgPaths.p4188700} fill="white" />
              </svg>
            </button>
          </div>

          {/* Menu Content */}
          <div className="px-4 py-6">
            {navSections.map((section, sectionIndex) => {
              const isExpanded = expandedSections.has(sectionIndex);

              return (
                <div key={sectionIndex} className="mb-4">
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(sectionIndex)}
                    className="w-full flex items-center justify-between py-4 border-b border-[#e2e2e2]"
                  >
                    <h3
                      className="font-black text-[18px] leading-[24px] text-[#111] uppercase"
                      style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}
                    >
                      {section.label}
                    </h3>

                    {/* Plus/Minus Icon */}
                    <div className="w-[24px] h-[24px] border border-[#111] flex items-center justify-center">
                      {isExpanded ? (
                        <svg width="12" height="2" viewBox="0 0 12 2" fill="none">
                          <path d="M0 1H12" stroke="#111" strokeWidth="2" />
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 0V12M0 6H12" stroke="#111" strokeWidth="2" />
                        </svg>
                      )}
                    </div>
                  </button>

                  {/* Section Items */}
                  {isExpanded && (
                    <div className="py-4 pl-0">
                      {section.items.map((item, itemIndex) => {
                        const className = "block w-full text-left py-3 text-[#111] text-[16px] leading-[24px] hover:opacity-70 transition-opacity";
                        const style = { fontVariationSettings: "'wdth' 100, 'YTLC' 500" };
                        const close = () => setMobileMenuOpen(false);
                        return item.to ? (
                          <Link key={itemIndex} to={item.to} onClick={close} className={className} style={style}>
                            {item.label}
                          </Link>
                        ) : (
                          <button key={itemIndex} onClick={close} className={className} style={style}>
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
