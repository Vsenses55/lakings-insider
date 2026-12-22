import { Fragment } from "react";
import Component300X250Ads from "../../imports/300X250Ads";
import ArticleLink from "./ArticleLink";
import SectionLabel from "./SectionLabel";

const HEADLINE = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum";
const META = "By Zach Dooley • Feb 6, 2021 • 54 comments";

type SidebarProps = { title: string; label: string };

// Right column on category and article pages: five headlines and the 300x250 ad.
export default function Sidebar({ title, label }: SidebarProps) {
  return (
    <aside className="w-full lg:w-[380px] shrink-0 flex flex-col gap-[40px] lg:gap-[64px]">
      <div className="flex flex-col gap-[24px] w-full">
        <SectionLabel text={title} />
        {Array.from({ length: 5 }, (_, index) => (
          <Fragment key={index}>
            {index > 0 && <div aria-hidden="true" className="w-full border-t-[0.5px] border-[#999]" />}
            <ArticleLink label={label} className="flex flex-col gap-[16px] w-full lg:max-w-[300px] text-[#111]">
              <p className="font-['Nunito_Sans',sans-serif] leading-[20px] text-[16px]" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                {HEADLINE}
              </p>
              <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[13px]" style={{ fontWeight: 500, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                {META}
              </p>
            </ArticleLink>
          </Fragment>
        ))}
      </div>
      <div className="h-[327px] w-full max-w-[380px] mx-auto">
        <Component300X250Ads />
      </div>
    </aside>
  );
}
