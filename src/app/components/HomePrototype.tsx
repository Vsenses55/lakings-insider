import { useState } from "react";
import clsx from "clsx";
import svgPathsBanner from "../../imports/svg-lubgdmrf6i";
import imgSpotlight from "figma:asset/37a3ef8ceea7c4c2aa91ebde5a7452f6eabefbb4.png";
import imgTakeoverAd from "figma:asset/c416c616ba831f3b7bac9561b3d59cf436f6fe2e.png";
import img300X250Banner from "figma:asset/d9c885db4474efee935f50587302772a7bab1299.png";
import imgCardFight from "../../assets/kings-card-fight.png";
import imgCardGoalie from "../../assets/kings-card-goalie.png";
import imgCardForward from "../../assets/kings-card-forward.png";
import imgCardMatchup from "../../assets/kings-card-matchup.png";
import imgPodcastKingsMen from "../../assets/podcast-all-the-kings-men.png";
import imgPodcastOntarioReign from "../../assets/podcast-ontario-reign.png";
import imgPodcastFoxFaust from "../../assets/podcast-fox-and-faust.png";
import imgPodcastKotp from "../../assets/podcast-kotp.png";
// Component imports
import CardImport from "../../imports/Card";
import Button from "../../imports/Button";
import Label from "../../imports/Label";
import Podcasts from "../../imports/Podcasts";
import ButtonMorePodcasts from "../../imports/Button-68-594";
import Component300X250Ads from "../../imports/300X250Ads";
import ListHeadlinesMayorsManor from "../../imports/ListHeadlines-69-97";
import Section from "../../imports/Section-69-426";
import InteractiveSubscribe from "./InteractiveSubscribe";
import Reveal from "./Reveal";
import ArticleLink from "./ArticleLink";
import SiteLayout from "./SiteLayout";
import Trending from "./Trending";

const imgFeaturedImage = "https://images.unsplash.com/photo-1771938429358-09d2637c1eaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjBnYW1lJTIwYWN0aW9ufGVufDF8fHx8MTc3MzU5MzIyM3ww&ixlib=rb-4.1.0&q=80&w=1080";
const imgReferee = "https://images.unsplash.com/photo-1615015324755-69c2d6f3c3de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjByZWZlcmVlJTIwaWNlfGVufDF8fHx8MTc3Mzc3MTM0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const imgHockeyArena = "https://images.unsplash.com/photo-1611483446721-898ab75ac42f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBob2NrZXklMjBhcmVuYXxlbnwxfHx8fDE3NzM3Nzk2OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

type CopyProps = {
  body: string;
  author: string;
  additionalClassNames?: string;
};

function Copy({ body, author, children, additionalClassNames = "" }: React.PropsWithChildren<CopyProps>) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[18px] items-start relative shrink-0", additionalClassNames)}>
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Header">
        {children}
      </div>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#111] w-full">
        <div className="font-['Nunito_Sans',sans-serif] leading-[20px] relative shrink-0 text-[16px] w-full whitespace-pre-wrap" style={{ fontWeight: 400, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
          <p className="mb-0">{body}</p>
          <p>{`Sean Walker both exited the game early with injuries that were extremely difficult to  `}</p>
        </div>
        <p className="font-['Nunito_Sans',sans-serif] leading-[16px] relative shrink-0 text-[13px] w-full" style={{ fontWeight: 500, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
          {author}
        </p>
      </div>
    </div>
  );
}

function ListHeadlinesDivider() {
  return (
    <div className="h-0 relative shrink-0 w-full md:w-[378px]">
      <div className="absolute inset-[-0.13px_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 378 0.25">
          <path d="M0 0.125H378" stroke="#111111" strokeWidth="0.25" />
        </svg>
      </div>
    </div>
  );
}

type ListHeadlinesLabelTextProps = {
  text: string;
};

function ListHeadlinesLabelText({ text }: ListHeadlinesLabelTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#999] border-b-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-center justify-center py-[10px] relative shrink-0">
        <div aria-hidden="true" className="absolute border-[#111] border-b-2 border-solid inset-0 pointer-events-none" />
        <p className="font-['Flama',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#121212] text-[19px] uppercase whitespace-nowrap" style={{ fontWeight: 700 }}>{text}</p>
      </div>
    </div>
  );
}

type PostHeadlineProps = {
  className?: string;
  author?: string;
  headline?: string;
  label?: string;
};

function PostHeadline({ className, author = "By Zach Dooley • Feb 6, 2021 • 54 comments", headline = "This is where a long headline would appear", label = "Label" }: PostHeadlineProps) {
  return (
    <ArticleLink label={label} className={clsx("block", className || "relative w-full md:w-[276px]")}>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative text-[#111] w-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
          <p className="font-['Nunito_Sans',sans-serif] leading-[16px] relative shrink-0 text-[13px] uppercase w-full" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
            {label}
          </p>
          <p className="font-['Flama',sans-serif] leading-[24px] not-italic relative shrink-0 text-[19px] w-full" style={{ fontWeight: 600 }}>{headline}</p>
        </div>
        <p className="font-['Nunito_Sans',sans-serif] leading-[16px] relative shrink-0 text-[13px] w-full" style={{ fontWeight: 500, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
          {author}
        </p>
      </div>
    </ArticleLink>
  );
}

type CardProps = {
  className?: string;
  author?: string;
  body?: string;
  children?: React.ReactNode | null;
  headline?: string;
  label?: string;
};

function Card({ className, author = "By Zach Dooley • 1 hour ago • 54 comments", body = "It was first and foremost a scary evening for the LA Kings, as defensemen Matt Roy and\nSean Walker both exited the game early with injuries that were extremely difficult to  ", children = null, headline = "Final - Kings 6, Wild 3 - Doughty, McLellan", label = "POSTGAME NOTES" }: CardProps) {
  return (
    <div className={className || "relative w-full"}>
      <div className="content-stretch flex flex-col gap-[40px] items-start relative w-full">
        <div className="bg-[#ab5b5b] relative shrink-0 w-full overflow-hidden" style={{ aspectRatio: '790/497' }}>
          {children || null}
        </div>
        <Copy additionalClassNames="w-full" body={body} author={author}>
          <p className="font-['Nunito_Sans',sans-serif] leading-[16px] relative shrink-0 text-[#444] text-[13px] uppercase whitespace-nowrap" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
            {label}
          </p>
          <p className="font-['Flama',sans-serif] leading-[28px] md:leading-[32px] not-italic relative shrink-0 text-[24px] md:text-[28px] w-full" style={{ fontWeight: 600 }}>{headline}</p>
        </Copy>
      </div>
    </div>
  );
}

type LabelItemProps = {
  className?: string;
  labels?: string;
  state?: "Default" | "Hover";
};

function LabelItem({ className, labels = "LABELS", state = "Default" }: LabelItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const currentState = isHovered ? "Hover" : state;
  
  return (
    <button
      className={className || "relative"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center relative">
          <p className={`font-['Nunito_Sans',sans-serif] leading-[20px] relative shrink-0 text-[14px] md:text-[16px] whitespace-nowrap ${currentState === "Hover" ? "text-[#adadad]" : "text-white"}`} style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
            {labels}
          </p>
        </div>
      </div>
    </button>
  );
}

type ListHeadlinesProps = {
  className?: string;
  children?: React.ReactNode;
};

function ListHeadlines({ className, children }: ListHeadlinesProps) {
  return (
    <div className={className || "relative w-full"}>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative w-full">
        {children}
      </div>
    </div>
  );
}

function Ad300x250Banner() {
  return (
    <div className="relative size-full" data-name="300x250 Ads">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 380 327">
        <g id="Path 164">
          <g id="Vector" />
          <path d={svgPathsBanner.p6d92e00} fill="var(--fill-0, #999999)" id="Vector_2" />
        </g>
      </svg>
      <div className="absolute inset-[10.09%_10.53%_13.46%_10.53%]" data-name="300x250">
        <img alt="" className="absolute block max-w-none size-full" height="250" src={img300X250Banner} width="300" />
      </div>
      <p className="absolute font-['Nunito_Sans:Medium',sans-serif] font-medium inset-[91.44%_35.53%_5.81%_36.05%] leading-[16px] text-[#6c7077] text-[13px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
        ADVERTISEMENT
      </p>
    </div>
  );
}

export default function HomePrototype() {
  return (
    <SiteLayout
      background={
        /* Background Image - max 1920px, positioned behind content */
        <div className="absolute left-1/2 top-[80px] w-[1920px] h-[1080px] -translate-x-1/2 z-[2] pointer-events-none hidden lg:block">
          <img alt="" className="w-[1920px] h-[1080px]" src={imgTakeoverAd} />
        </div>
      }
    >
      {/* Featured Section with Editor's Picks and Ad */}
      <Reveal>
        <Section />
      </Reveal>

      {/* Spotlight Section */}
      <Reveal className="w-full">
        <ArticleLink label="Off the Ice" className="w-full flex flex-col md:flex-row gap-0">
        <div className="w-full md:w-1/2">
          <img alt="Spotlight" className="w-full h-auto md:h-[442px] object-cover" src={imgSpotlight} />
        </div>
        <div className="bg-[#111] w-full md:w-1/2 flex flex-col justify-between p-8 md:p-12 min-h-[400px] md:h-[442px]">
          <div className="flex items-start justify-end w-full">
            <p className="font-['Flama',sans-serif] leading-[24px] not-italic text-[#999] text-[19px] uppercase" style={{ fontWeight: 700 }}>SPOTLIGHT</p>
          </div>
          <div className="flex flex-col gap-8 md:gap-12">
            <div className="flex flex-col gap-3">
              <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#ccc] text-[13px] uppercase" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                OFF THE ICE
              </p>
              <p className="font-['Flama',sans-serif] leading-[28px] md:leading-[32px] text-[24px] md:text-[28px] text-white" style={{ fontWeight: 600 }}>
                Anze Kopitar, Dr. Maurice O'Gorman named January West Division "Stars of the Month"
              </p>
              <p className="font-['Nunito_Sans',sans-serif] leading-[20px] text-[#ccc] text-[14px] md:text-[16px]" style={{ fontWeight: 400, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                LA Kings forward Anze Kopitar and Children's Hospital Los Angeles doctor Maurice O'Gorman have been selected as the NHL's West Division "Stars of the Month" for the month of January.
              </p>
            </div>
            <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#ccc] text-[13px]" style={{ fontWeight: 500, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
              By Zach Dooley • 1/20/2021 • 54 comments
            </p>
          </div>
        </div>
        </ArticleLink>
      </Reveal>

      {/* 2-Column Grid Section */}
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-[780px_380px] gap-6 lg:gap-[40px]">
          {/* Left Column - 780px */}
          <Reveal className="w-full lg:max-w-[780px] flex flex-col gap-[40px]">
            {/* 2x2 Grid of Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[40px]">
              {/* Card 1 */}
              <ArticleLink label="Postgame Notes">
                <div className="block sm:hidden">
                  <CardImport states="Small Mobile" imageUrl={imgCardFight} />
                </div>
                <div className="hidden sm:block">
                  <CardImport states="Small" imageUrl={imgCardFight} />
                </div>
              </ArticleLink>

              {/* Card 2 */}
              <ArticleLink label="Postgame Notes">
                <div className="block sm:hidden">
                  <CardImport states="Small Mobile" imageUrl={imgCardGoalie} />
                </div>
                <div className="hidden sm:block">
                  <CardImport states="Small" imageUrl={imgCardGoalie} />
                </div>
              </ArticleLink>

              {/* Card 3 */}
              <ArticleLink label="Postgame Notes">
                <div className="block sm:hidden">
                  <CardImport states="Small Mobile" imageUrl={imgCardForward} />
                </div>
                <div className="hidden sm:block">
                  <CardImport states="Small" imageUrl={imgCardForward} />
                </div>
              </ArticleLink>

              {/* Card 4 */}
              <ArticleLink label="Postgame Notes">
                <div className="block sm:hidden">
                  <CardImport states="Small Mobile" imageUrl={imgCardMatchup} />
                </div>
                <div className="hidden sm:block">
                  <CardImport states="Small" imageUrl={imgCardMatchup} />
                </div>
              </ArticleLink>
            </div>

            {/* More News Button */}
            <div className="w-full h-[47px]">
              <Button />
            </div>

            {/* Label and Podcasts */}
            <div className="flex flex-col gap-[40px]">
              <Label />
              <Podcasts
                imageUrl1={imgPodcastKingsMen}
                imageUrl2={imgPodcastOntarioReign}
                imageUrl3={imgPodcastFoxFaust}
                imageUrl4={imgPodcastKotp}
              />
            </div>

            {/* More Podcasts Button */}
            <div className="w-full h-[47px]">
              <ButtonMorePodcasts />
            </div>
          </Reveal>

          {/* Right Column - 380px */}
          <Reveal className="w-full flex flex-col gap-[40px]" delay={0.15}>
            <div className="h-[327px] w-full">
              <Component300X250Ads />
            </div>
            
            <div className="w-full">
              <ListHeadlines>
                <ListHeadlinesLabelText text="LAKINGS.COM" />
                <PostHeadline
                  className="w-full"
                  headline="Looking back on this date in LA Kings History"
                  label="FEATURED STORIES"
                  author="By Zach Dooley • Feb 6, 2021 • 54 comments"
                />
                <ListHeadlinesDivider />
                <PostHeadline
                  className="w-full"
                  headline="Kings Care Happenings - Fan Cutouts, Blood Drive, Heros, O'Ree"
                  label="OFF THE ICE"
                  author="By Zach Dooley • Feb 6, 2021 • 54 comments"
                />
                <ListHeadlinesDivider />
                <PostHeadline
                  className="w-full"
                  headline="Anze Kopitar named January West Division Star"
                  label="FEATURED STORIES"
                  author="By Zach Dooley • Feb 6, 2021 • 54 comments"
                />
                <ListHeadlinesDivider />
                <PostHeadline
                  className="w-full"
                  headline="Kings vs Wild Preview: Time to bounce back"
                  label="GAME PREVIEW"
                  author="By Zach Dooley • Feb 6, 2021 • 54 comments"
                />
                <ListHeadlinesDivider />
                <PostHeadline
                  className="w-full"
                  headline="Final - Kings 6, Wild 3 - Doughty, McLellan"
                  label="POSTGAME NOTES"
                  author="By Zach Dooley • Feb 6, 2021 • 54 comments"
                />
              </ListHeadlines>
            </div>
            
            <div className="w-full">
              <ListHeadlinesMayorsManor />
            </div>
          </Reveal>
        </div>
      </div>

      <Trending />

      {/* Subscribe & Tickets Section */}
      <Reveal className="w-full max-w-[1200px]">
        <InteractiveSubscribe />
      </Reveal>
    </SiteLayout>
  );
}
