import { Link, Navigate, useParams } from "react-router";
import Comments from "../components/Comments";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import ShareLinks from "../components/ShareLinks";
import Sidebar from "../components/Sidebar";
import SiteLayout from "../components/SiteLayout";
import { categoryPath, getCategory } from "../data/categories";
import imgHero from "../../assets/subpages/article-hero.jpg";
import imgTweet from "../../assets/subpages/article-tweet.jpg";

const HEADLINE = "Excepteur sint occaecat cupidatat non proident";
const nunito = (fontWeight: number) => ({ fontWeight, fontVariationSettings: "'wdth' 100, 'YTLC' 500" });

const prose =
  "font-['Nunito_Sans',sans-serif] font-normal text-[#111] text-[16px] leading-[28px] md:text-[17px] md:leading-[30px] flex flex-col gap-[28px] md:gap-[30px] w-full [&_strong]:font-extrabold";

function Lines({ title, lines }: { title?: string; lines: string[] }) {
  return (
    <div>
      {title && <p><strong>{title}</strong></p>}
      {lines.map((line) => <p key={line}>{line}</p>)}
    </div>
  );
}

const RULES = [
  "No profanity, slurs or other offensive language. Replacing letters with symbols does not turn expletives into non-expletives.",
  "Personal attacks against other blog commenters, and/or blatant attempts to antagonize other commenters, are not tolerated. Respectful disagreement is encouraged. Posts that continually express the same singular opinion will be deleted.",
  "Comments that incite political, religious or similar debates will be deleted.",
  "Please do not discuss, or post links to, websites that illegally stream NHL games.",
  "Posting under multiple user names is not allowed. Do not type in all caps. All violations are subject to comment deletion and/or banning of commenters, per the discretion of the blog administrator.",
];

export default function ArticlePage() {
  const category = getCategory(useParams().slug);
  if (!category) return <Navigate to="/" replace />;
  const { label } = category;

  return (
    <SiteLayout title={HEADLINE}>
      {/* Header and hero */}
      <Reveal className="w-full flex flex-col gap-[24px] md:gap-[40px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <div className="flex flex-col gap-[14px] max-w-[656px] text-[#111]">
            <div className="flex flex-col gap-[8px]">
              <Link to={categoryPath(label)} className="self-start font-['Nunito_Sans',sans-serif] leading-[16px] text-[#444] text-[13px] uppercase hover:opacity-70 transition-opacity" style={nunito(900)}>
                {label}
              </Link>
              <h1 className="font-['Flama',sans-serif] leading-[28px] md:leading-[32px] text-[24px] md:text-[28px]" style={{ fontWeight: 600 }}>
                {HEADLINE}
              </h1>
            </div>
            <p className="font-['Nunito_Sans',sans-serif] leading-[20px] text-[16px]" style={nunito(400)}>
              Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere.
            </p>
            <p className="font-['Nunito_Sans',sans-serif] leading-[16px] text-[13px]" style={nunito(500)}>
              By Zach Dooley • 1 hour ago • 54 comments
            </p>
          </div>
          <ShareLinks title={HEADLINE} />
        </div>
        <img src={imgHero} alt="Overhead view of goaltender Cal Petersen tracking a puck in the crease" width={1200} height={580} className="w-full h-auto aspect-[4/3] sm:aspect-[1200/580] object-cover" />
      </Reveal>

      <div className="flex flex-col lg:flex-row gap-[40px] items-start w-full">
        {/* Not wrapped in Reveal: it is far taller than the screen, so the
            20%-visible trigger would never fire on a phone. */}
        <article className="flex flex-col gap-[40px] w-full lg:w-[780px] shrink-0">
          <SectionLabel text={label} />

          <div className={prose} style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
            <p>The LA Kings hit the road for the first time this season with a four-game trip, beginning tonight in St. Louis. The Kings will play two games against the Blues, tonight and tomorrow, followed by a two-game set in Minnesota.</p>
            <div>
              <p><strong>Who:</strong> Los Angeles Kings (1-1-2) @ St. Louis Blues (2-1-1)</p>
              <p><strong>What:</strong> NHL REGULAR SEASON GAME</p>
              <p><strong>When:</strong> Saturday, January 23 @ 5:00 PM Pacific</p>
              <p><strong>Where:</strong> Enterprise Center – St. Louis, MO</p>
              <p><strong>How to follow:</strong> VIDEO: Fox Sports West – AUDIO – iHeart Radio – TWITTER: @DooleyLAK</p>
            </div>
            <p><strong>Head-to-head:</strong> The Blues took both head-to-head matchups against the Kings last season, including a 5-2 victory in Missouri. St. Louis has won seven of the last ten head-to-head meetings between the two teams and the Kings are 4-5-1 in their last 10 games at Enterprise Center. For the Kings, Alex Iafallo (2-0-2), Drew Doughty (0-2-2) and Anze Kopitar (0-2-2) each collected two points from the season series against St. Louis last season, with Iafallo scoring a goal in both games. For the Blues, forward Brayden Schenn had four goals against the Kings last season, while Vince Dunn (2-1-3), Jaden Schwartz (1-2-3) and David Perron (0-3-3) each had three points.</p>
            <p><strong>Kings Vitals:</strong> Goaltender Cal Petersen, who was off first this morning, has fond memories of St. Louis – The Kings netminder picked up his first career NHL shutout at Enterprise Center on November 19, 2018, as he saved all 29 shots that came his way in what was just his third career NHL start. The shutout is the only one to Petersen’s name at the NHL level, though he had four a season ago with the Ontario Reign. In his NHL career, Petersen has posted excellent numbers in a 10-game sample size on the road. The Iowa native is 5-4-1 with a .933 save percentage and a 2.38 goals against average. He also has a really cool goalie mask!</p>
          </div>

          {/* Embedded tweet */}
          <Reveal className="w-full max-w-[609px]">
            <div className="border-[0.5px] border-[#999] p-[16px] sm:p-[32px]">
              <img src={imgTweet} alt="Tweet from @LAKings: “@CalPetersen40 bringing the heat with his new mask”, with four photos of the mask" width={1095} height={1038} className="w-full h-auto" />
            </div>
          </Reveal>

          <div className={prose} style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
            <Lines title="Here’s how the team lined up at this morning’s skate –" lines={["Kempe – Kopitar – Iafallo", "Athanasiou – Lizotte – Carter", "Andersson – Vilardi – Brown", "Grundstrom – Amadio – Moore"]} />
            <Lines lines={["Anderson – Doughty", "Clague – Roy", "MacDermid – Walker"]} />
            <Lines lines={["Petersen", "Quick"]} />
            <p>The forward lines look to be remaining in place from what we saw on Thursday against Colorado. The Kempe – Kopitar – Iafallo line produced the only 5-on-5 goal for the Kings, with Kempe burying Kopitar’s cross-ice feed for the game-winning goal late in the third period.</p>
            <p>“I thought they were effective,” McLellan said of the new-look top line. “I thought that Kempe gave [the top line] a little bit more pace, and I thought Brownie fit well with Gabe and that group. The flip was something we’re happy with to this point, and we’ll see if we can build off of it.”</p>
            <p>In terms of roster moves for tonight, Lias Andersson was activated from the taxi squad in order to play tonight – this move happened this afternoon. More on Andersson that below.</p>
            <p>In terms of the defense, McLellan said to expect the Mikey Anderson – Drew Doughty pairing to continue tonight. He adjusted the defensive pairings during Thursday’s win over Colorado and attributed some of the comeback efforts to those adjustments.</p>
            <p>“We did [like what we saw from the Anderson – Doughty pairing],” McLellan said. “We thought that when that change was made, it kind of coincided with us getting back into the game, and I think that helped us a little bit….the Anderson – Doughty pair we liked the second half of the game.”</p>
            <p>The odd man out in this scenario is Olli Maatta, who McLellan confirmed will not play tonight. The Kings Head Coach reiterated that he still believes that Maatta will be a good player for the Kings, but feels he needs to reset a bit, to “play to his capabilities.”</p>
            <p><strong>Blues Vitals:</strong> Expect goaltender Jordan Binnington to get the start in net tonight for the Blues. Binnington has faced the Kings three times in his professional career to date and has posted a 2-1-0 record, along with a .926 save percentage and a 2.36 goals against average.</p>
            <p>Defenseman Marco Scandella missed the most recent game for the Blues, on Wednesday, but returned to practice yesterday afternoon and skated this morning. Scandella is expected to be in the lineup tonight for the home side.</p>
            <Lines title="Per the Blues’ website, here are tonight’s expected lines –" lines={["Sanford – O’Reilly – Perron", "Schwartz – Schenn – Kyrou", "Hoffman – Thomas – Bozak", "Clifford – Barbashev – Sundqvist"]} />
            <Lines lines={["Krug – Parayko", "Scandella – Faulk", "Dunn – Gunnarsson"]} />
            <Lines lines={["Binnington", "Husso"]} />
            <p>In the Blues, the Kings are expecting a difficult challenge. The 2019 Stanley Cup Champions still have the bulk of that core together and will pose a tough test as the Kings hit the road for the first time this season.</p>
            <p>“I would say that last year’s games against St. Louis came very early in the year, the second one was in and around Christmas, and we didn’t get to play them the third time,” McLellan said. “They were the Stanley Cup champs, and carried them that way, they still have that in their locker room. They’re big, they grind it out, they play a very good 5-on-5 game. Their [defensemen] are up in the rush and we just saw a team that had that as well in Colorado. I think they’re a little more straight-line maybe than Colorado, maybe a little more physicality, but they provide a handful for anybody that plays them, us included.”</p>
          </div>

          <Comments />

          <div className="bg-[#f8f8f8] w-full px-[24px] py-[32px] md:px-[101px] md:py-[79px] font-['Nunito_Sans',sans-serif] text-[#111] text-[16px] leading-[26px]" style={nunito(400)}>
            <h2 className="text-[16px] leading-[26px]" style={nunito(800)}>Rules for Blog Commenting</h2>
            <ul className="mt-[26px] flex flex-col gap-[26px]">
              {RULES.map((rule) => <li key={rule}>• {rule}</li>)}
            </ul>
          </div>
        </article>

        <Sidebar title="Related" label={label} />
      </div>
    </SiteLayout>
  );
}
