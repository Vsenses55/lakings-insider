import { Link } from "react-router";
import svgPaths from "../../imports/svg-j40jpafphk";
import svgPathsBackToTop from "../../imports/svg-th3p13k14g";
import imgLogoWhite from "figma:asset/565011f0c92ee033210f2e9a9169872b17c5838a.png";
import Reveal from "./Reveal";
import { categoryPath } from "../data/categories";

type MenuItemProps = {
  className?: string;
  icon?: boolean;
  label?: string;
  to?: string;
};

function MenuItem({ className, icon = true, label = "Menu Item", to }: MenuItemProps) {
  return (
    <div className={className || "relative"}>
      <div className="content-stretch flex gap-[8px] items-start relative">
        {icon && (
          <div className="h-[10.956px] relative shrink-0 w-[10.954px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9537 10.9557">
              <path d={svgPaths.p3db42300} fill="#B7B7B7" />
            </svg>
          </div>
        )}
        <p className="font-['Nunito_Sans',sans-serif] leading-[20px] relative shrink-0 text-[#f9f9f9] text-[16px] whitespace-nowrap" style={{ fontWeight: 400, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
          {to ? <Link to={to} className="hover:opacity-70 transition-opacity">{label}</Link> : label}
        </p>
      </div>
    </div>
  );
}

type ColumnItemsProps = {
  className?: string;
  children?: React.ReactNode | null;
};

function ColumnItems({ className, children = null }: ColumnItemsProps) {
  return (
    <div className={className || "relative"}>
      <div className="content-stretch flex flex-col items-start relative gap-2">
        {children || <MenuItem />}
      </div>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <Reveal as="footer" className="bg-[#111] w-full px-4 md:px-12 py-12 md:py-20 z-[1]">
      <div className="flex flex-col gap-12 md:gap-16 w-full max-w-[1200px] mx-auto">
        {/* Top Row - Logo and Social Icons */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Logo */}
          <div className="h-[43px] w-[200px] md:w-[250px] shrink-0">
            <img alt="LA Kings Insider" className="h-full w-auto" src={imgLogoWhite} />
          </div>

          {/* Social Icons */}
          <div className="flex gap-[22px] items-center shrink-0">
            <div className="h-[22.516px] w-[22px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22.5161">
                <path d={svgPaths.p285a800} fill="#999999" />
              </svg>
            </div>
            <div className="h-[22.509px] w-[22.512px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5123 22.5094">
                <path d={svgPaths.p20663500} fill="#999999" />
              </svg>
            </div>
            <div className="h-[22.457px] w-[22.979px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.979 22.457">
                <path d={svgPaths.p6684ef2} fill="#999999" />
              </svg>
            </div>
            <div className="h-[18.163px] w-[25.833px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.8333 18.163">
                <path d={svgPaths.pece7480} fill="#999999" />
              </svg>
            </div>
          </div>
        </div>

        {/* Middle - Links */}
        <div className="flex flex-wrap gap-8 md:gap-16">
          <ColumnItems>
            <MenuItem icon={false} label="Behind the scenes" to={categoryPath("Behind the scenes")} />
            <MenuItem icon={false} label="Off the Ice" to={categoryPath("Off the Ice")} />
            <MenuItem icon={false} label="Looking to the future" to={categoryPath("Looking to the future")} />
            <MenuItem icon={false} label="The Nitty Gritty" to={categoryPath("The Nitty Gritty")} />
            <MenuItem icon={false} label="Game Analysis" to={categoryPath("Game Analysis")} />
            <MenuItem icon={false} label="Ontario Reign" to={categoryPath("Ontario Reign")} />
          </ColumnItems>
          <ColumnItems>
            <MenuItem label="LA Kings Audio Network" />
            <MenuItem icon={false} label="All The Kings Men" to={categoryPath("All The Kings Men")} />
            <MenuItem icon={false} label="Fox & Faust" to={categoryPath("Fox & Faust")} />
            <MenuItem icon={false} label="The Reign Check" to={categoryPath("The Reign Check")} />
            <MenuItem icon={false} label="Kings of the Podcast" to={categoryPath("Kings of the Podcast")} />
            <MenuItem icon={false} label="Videos" to={categoryPath("Videos")} />
          </ColumnItems>
          <ColumnItems>
            <MenuItem label="LAKings.com" />
            <MenuItem icon={false} label="About" />
            <MenuItem icon={false} label="Archives" />
          </ColumnItems>
        </div>

        {/* Bottom - Privacy, Copyright, and Back to Top Button */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 text-[#b7b7b7]">
            <p className="text-[15px]">Privacy Policy | Terms of Service</p>
            <p className="font-['Nunito_Sans',sans-serif] text-[14px]" style={{ fontWeight: 600, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
              © 2021 LA KINGS INSIDER
            </p>
          </div>

          {/* Back to Top Button */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="size-[49.5px] relative shrink-0 hover:opacity-70 transition-opacity"
            aria-label="Back to top"
          >
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.5 49.5">
              <rect height="49" stroke="#999999" strokeWidth="0.5" width="49" x="0.25" y="0.25" />
              <path d={svgPathsBackToTop.p1a876680} fill="#999999" />
            </svg>
          </button>
        </div>
      </div>
    </Reveal>
  );
}
