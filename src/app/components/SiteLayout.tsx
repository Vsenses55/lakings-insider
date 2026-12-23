import { useEffect } from "react";
import clsx from "clsx";
import imgAds from "figma:asset/7abbc6cb054696a20fcd790bf4232219b3f761c2.png";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

type SiteLayoutProps = React.PropsWithChildren<{
  title?: string;
  /** Full-bleed artwork behind the content (homepage takeover ad). */
  background?: React.ReactNode;
}>;

// Page shell shared by every page: nav, banner ad, white container, footer.
export default function SiteLayout({ title, background, children }: SiteLayoutProps) {
  useEffect(() => {
    document.title = title ? `${title} | LA Kings Insider` : "LA Kings Insider";
  }, [title]);

  return (
    <div className="bg-white flex flex-col gap-0 lg:gap-[40px] items-center relative w-full min-h-screen">
      {background}

      <SiteHeader />

      {/* Banner Ad */}
      <div className="relative z-[4] hidden lg:block">
        <img alt="Advertisement" className="block" height="90" src={imgAds} width="728" />
      </div>

      {/* White Container - 1296px with padding, content max 1200px */}
      <div
        className={clsx(
          "bg-white border flex flex-col gap-[48px] items-center justify-center overflow-clip p-6 md:p-12 relative w-full max-w-[1296px] z-[3]",
          // The outline only separates content from background artwork; elsewhere
          // it stays transparent so the container keeps the same size.
          background ? "border-[#ECECEC]" : "border-transparent"
        )}
      >
        {/* Content wrapper - max 1200px */}
        <div className="w-full max-w-[1200px] flex flex-col gap-[48px]">{children}</div>
      </div>

      <SiteFooter />
    </div>
  );
}
