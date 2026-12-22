import ArticleLink from "./ArticleLink";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const imgHockeyAction = "https://images.unsplash.com/flagged/photo-1550585477-a025700d7fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjBwbGF5ZXIlMjBhY3Rpb258ZW58MXx8fHwxNzczNzc5Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const imgGoalieSave = "https://images.unsplash.com/photo-1551241784-1058bb555220?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjBnb2FsaWUlMjBzYXZlfGVufDF8fHx8MTc3Mzc3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const imgTeamCelebration = "https://images.unsplash.com/photo-1612639401210-3db99c43b320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjB0ZWFtJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzczNzc5NjkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const articles = [
  { label: "Postgame Notes", headline: "Compete & Intensity, Maatta, FRK Getting Close, the Modern Enforcer", image: imgHockeyAction },
  { label: "Postgame Notes", headline: "Compete & Intensity, Maatta, FRK Getting Close, the Modern Enforcer", image: imgGoalieSave },
  { label: "Angeles Analysis", headline: "Kings sign Andreas Athanasiou to one-year contract", image: imgTeamCelebration },
];

// Three-up trending row shared by the homepage and category pages.
export default function Trending() {
  return (
    <Reveal className="w-full">
      <div className="mb-6">
        <SectionLabel text="Trending" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[40px]">
        {articles.map(({ label, headline, image }) => (
          <ArticleLink key={headline + image} label={label}>
            <div className="flex flex-col gap-[18px]">
              <div className="bg-[#111] h-[206px] w-full overflow-hidden">
                <img src={image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-[12px]">
                <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#444] text-[13px] uppercase" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                  {label}
                </p>
                <p className="font-['Flama',sans-serif] leading-[24px] not-italic text-[#111] text-[19px]" style={{ fontWeight: 600 }}>
                  {headline}
                </p>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] leading-[20px] text-[#111] text-[16px]" style={{ fontWeight: 400, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                The Kings CARE Foundation participated in several events throughout the course of November
              </p>
              <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[#111] text-[13px]" style={{ fontWeight: 500, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
                By Zach Dooley • 1 hour ago • 54 comments
              </p>
            </div>
          </ArticleLink>
        ))}
      </div>
    </Reveal>
  );
}
