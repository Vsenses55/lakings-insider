import { useState } from "react";
import { Navigate, useParams } from "react-router";
import Button from "../../imports/Button";
import ArticleLink from "../components/ArticleLink";
import InteractiveSubscribe from "../components/InteractiveSubscribe";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import Sidebar from "../components/Sidebar";
import SiteLayout from "../components/SiteLayout";
import Trending from "../components/Trending";
import { getCategory } from "../data/categories";
import img1 from "../../assets/subpages/recent-news-1.jpg";
import img2 from "../../assets/subpages/recent-news-2.jpg";
import img3 from "../../assets/subpages/recent-news-3.jpg";
import img4 from "../../assets/subpages/recent-news-4.jpg";
import img5 from "../../assets/subpages/recent-news-5.jpg";
import img6 from "../../assets/subpages/recent-news-6.jpg";

const IMAGES = [img1, img2, img3, img4, img5, img6];
const PAGE_SIZE = IMAGES.length;
const MAX_ROWS = PAGE_SIZE * 3;

const HEADLINE = "Lorem ipsum dolor sit amet, consectetur adipiscing, elit, sed do eiusmod";
const BODY = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.";
const META = "By Zach Dooley • 1 hour ago • 54 comments";

const nunito = (fontWeight: number) => ({ fontWeight, fontVariationSettings: "'wdth' 100, 'YTLC' 500" });

// Phones get the homepage's compact thumbnail card; from `sm` up it is the
// 50/50 image and copy row from the design.
function ArticleRow({ label, image }: { label: string; image: string }) {
  return (
    <ArticleLink label={label} className="flex gap-[12px] sm:gap-[24px] lg:gap-[40px] items-start w-full">
      <div className="bg-[#111] shrink-0 overflow-hidden size-[120px] sm:size-auto sm:w-1/2 sm:aspect-[380/260] lg:w-[380px]">
        <img src={image} alt="" className="size-full object-cover" />
      </div>
      <div className="flex flex-col gap-[8px] sm:gap-[14px] flex-1 min-w-0">
        <div className="flex flex-col gap-[6px] sm:gap-[8px]">
          <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#444] text-[11px] sm:text-[13px] uppercase" style={nunito(900)}>
            {label}
          </p>
          <h2 className="font-['Flama',sans-serif] leading-[18px] sm:leading-[24px] text-[#111] text-[14px] sm:text-[19px]" style={{ fontWeight: 600 }}>
            {HEADLINE}
          </h2>
        </div>
        <p className="hidden sm:block font-['Nunito_Sans',sans-serif] leading-[20px] text-[#111] text-[16px]" style={nunito(400)}>
          {BODY}
        </p>
        <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#6c7077] sm:text-[#111] text-[13px]" style={nunito(500)}>
          {META}
        </p>
      </div>
    </ArticleLink>
  );
}

function CategoryLanding({ label }: { label: string }) {
  const [rowCount, setRowCount] = useState(PAGE_SIZE);

  return (
    <SiteLayout title={label}>
      <div className="flex flex-col lg:flex-row gap-[40px] items-start w-full">
        <div className="flex flex-col gap-[24px] sm:gap-[40px] w-full lg:w-[780px] shrink-0">
          <SectionLabel as="h1" text={label} />
          {Array.from({ length: rowCount }, (_, index) => (
            <Reveal key={index} className="w-full">
              <ArticleRow label={label} image={IMAGES[index % IMAGES.length]} />
            </Reveal>
          ))}
          {rowCount < MAX_ROWS && (
            <div className="w-full h-[50px]">
              <Button onClick={() => setRowCount((count) => count + PAGE_SIZE)} />
            </div>
          )}
        </div>
        <Sidebar title="lakings.com" label="Featured Stories" />
      </div>

      <Trending />

      <Reveal className="w-full max-w-[1200px]">
        <InteractiveSubscribe />
      </Reveal>
    </SiteLayout>
  );
}

export default function CategoryPage() {
  const category = getCategory(useParams().slug);
  if (!category) return <Navigate to="/" replace />;
  // Keyed so "More news" resets when moving between categories.
  return <CategoryLanding key={category.slug} label={category.label} />;
}
