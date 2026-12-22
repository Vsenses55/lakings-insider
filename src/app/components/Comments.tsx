import { useState } from "react";
import clsx from "clsx";
import arrowDown from "../../assets/subpages/comments-arrow-down.svg";
import arrowUp from "../../assets/subpages/comments-arrow-up.svg";
import avatar from "../../assets/subpages/comments-avatar.svg";
import bubble from "../../assets/subpages/comments-bubble.svg";
import caret from "../../assets/subpages/comments-caret.svg";
import dot from "../../assets/subpages/comments-dot.svg";
import email from "../../assets/subpages/comments-email.svg";
import recommend from "../../assets/subpages/comments-recommend.svg";
import replyArrow from "../../assets/subpages/comments-reply-arrow.svg";
import rss from "../../assets/subpages/comments-rss.svg";
import share from "../../assets/subpages/comments-share.svg";
import shareArrow from "../../assets/subpages/comments-share-arrow.svg";

const REACTIONS = [
  { emoji: "👍", label: "Upvote", count: 1 },
  { emoji: "😝", label: "Funny", count: 0 },
  { emoji: "😍", label: "Love", count: 0 },
  { emoji: "😯", label: "Surprised", count: 0 },
  { emoji: "😤", label: "Angry", count: 0 },
  { emoji: "😥", label: "Sad", count: 1 },
];

const COMMENT =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.";

// Reply depth of each comment, in display order.
const THREAD = [0, 0, 0, 1, 2, 0, 1];
const INDENT = ["", "pl-[24px] md:pl-[60px]", "pl-[48px] md:pl-[121px]"];

function Comment({ depth, expanded }: { depth: number; expanded?: boolean }) {
  return (
    <li className={clsx("flex gap-[12px] items-start w-full", INDENT[depth])}>
      <div aria-hidden="true" className="bg-[#eceef2] text-[#c2c6cd] rounded-[4px] size-[36px] md:size-[48px] shrink-0 flex items-center justify-center font-bold text-[15px] md:text-[20px]">
        NS
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-[5px] text-[#656c79] text-[12px] leading-[16px]">
          <span className="font-bold text-[13px] text-[#229cff]">Name Surname</span>
          {depth > 0 && (
            <>
              <img src={replyArrow} alt="in reply to" />
              <span className="font-bold text-[11px]">Previous Username</span>
            </>
          )}
          <img src={dot} alt="" />
          <span>22 days ago</span>
        </div>
        <p className={clsx("mt-[7px] text-[#2a2e2e] text-[15px] leading-[20px]", !expanded && "line-clamp-4 md:line-clamp-3")}>{COMMENT}</p>
        <div className="mt-[8px] flex items-center gap-[10px] text-[#656c79] text-[12px] leading-[16px]">
          <button type="button" aria-label="Vote up" className="py-[5px] hover:opacity-70"><img src={arrowUp} alt="" /></button>
          <span aria-hidden="true" className="bg-[#e7e9ef] w-[2px] h-[14px]" />
          <button type="button" aria-label="Vote down" className="py-[5px] hover:opacity-70"><img src={arrowDown} alt="" /></button>
          <img src={dot} alt="" />
          <button type="button" className="flex items-center gap-[4px] hover:opacity-70 text-[12px] font-normal">
            Share <img src={shareArrow} alt="" />
          </button>
        </div>
      </div>
    </li>
  );
}

// Static stand-in for the Disqus embed. Reactions and "recommend" toggle locally.
export default function Comments() {
  const [reaction, setReaction] = useState<string | null>("Upvote");
  const [recommended, setRecommended] = useState(false);
  const [batches, setBatches] = useState(1);
  const responses = REACTIONS.reduce((total, { count }) => total + count, 0) + (reaction ? 1 : 0);
  const strong = "font-bold text-[13px] text-[#656c79] flex items-center";

  return (
    <section aria-label="Comments" className="w-full font-['Inter',sans-serif] border-t-2 border-[#e7e9ef] pt-[36px]">
      {/* Reactions */}
      <div className="flex flex-col items-center text-[#2a2e2e] text-[15px]">
        <p className="font-bold">What do you think?</p>
        <p>{responses} Responses</p>
        <ul className="mt-[12px] grid grid-cols-3 sm:flex justify-center gap-[12px] w-full">
          {REACTIONS.map(({ emoji, label, count }) => {
            const active = reaction === label;
            return (
              <li key={label} className="flex flex-col items-center gap-[8px]">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setReaction(active ? null : label)}
                  className={clsx(
                    "w-full h-[36px] px-[8px] rounded-[4px] border flex items-center justify-center gap-[6px] text-[14px] font-normal whitespace-nowrap transition-colors",
                    active ? "bg-[#f0f8ff] border-[#2e9fff] text-[#1a7fd6]" : "border-[#e7e9ef] hover:border-[#c2c6cd]"
                  )}
                >
                  <span aria-hidden="true" className="text-[20px] leading-none">{emoji}</span>
                  {label}
                </button>
                <span className={active ? "text-[#1a7fd6]" : undefined}>{count + (active ? 1 : 0)}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tab bar */}
      <div className="mt-[40px] md:mt-[72px] flex items-start justify-between gap-[12px] border-b-2 border-[#e7e9ef] text-[14px] md:text-[15px] font-bold leading-[18px] text-[#656c79]">
        <div className="flex gap-[20px] md:gap-[30px]">
          <span className="text-black pb-[10px] -mb-[2px] border-b-2 border-[#229cff]">5 Comments</span>
          <span className="hidden sm:inline">LA Kings Insider</span>
        </div>
        <span className="flex items-center gap-[6px] whitespace-nowrap">
          <img src={bubble} alt="" /> Name Surname <img src={caret} alt="" className="rotate-45 -mt-[4px]" />
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[14px] flex items-center justify-between gap-[12px]">
        <div className="flex items-center gap-[16px] md:gap-[30px]">
          <button type="button" aria-pressed={recommended} onClick={() => setRecommended(!recommended)} className={clsx(strong, "gap-[6px] hover:opacity-70")}>
            <img src={recommend} alt="" /> Recommend
            <span className="bg-[#e7e9ef] text-[#494e58] text-[11px] rounded-[2px] px-[5px] leading-[18px]">{recommended ? 25 : 24}</span>
          </button>
          <button type="button" className={clsx(strong, "gap-[4px] hover:opacity-70")}>
            <img src={share} alt="" /> Share
          </button>
        </div>
        <button type="button" className={clsx(strong, "gap-[6px] whitespace-nowrap hover:opacity-70")}>
          <span><span className="hidden sm:inline">Sort by </span>Newest</span> <img src={caret} alt="" className="rotate-45 -mt-[4px]" />
        </button>
      </div>

      {/* Join */}
      <div className="mt-[18px] flex gap-[11px]">
        <img src={avatar} alt="" className="shrink-0" />
        <input
          type="text"
          aria-label="Join the discussion"
          placeholder="Join the discussion…"
          className="flex-1 min-w-0 h-[46px] px-[10px] rounded-[4px] border-2 border-[#e7e9ef] outline-none focus:border-[#229cff] text-[16px] md:text-[18px] text-[#2a2e2e] placeholder:text-[#757575]"
        />
      </div>

      <ul className="mt-[32px] flex flex-col gap-[28px]">
        {Array.from({ length: batches }, () => THREAD).flat().map((depth, index) => (
          <Comment key={index} depth={depth} expanded={index === 0} />
        ))}
      </ul>

      {batches < 3 && (
        <button type="button" onClick={() => setBatches(batches + 1)} className="mt-[32px] w-full h-[50px] bg-[#111] hover:bg-[#333] transition-colors text-white font-bold text-[15px]">
          MORE COMMENTS
        </button>
      )}

      <div className="mt-[48px] pt-[20px] border-t-2 border-[#e7e9ef] flex flex-wrap gap-x-[24px] gap-y-[12px]">
        <button type="button" className={clsx(strong, "gap-[4px] hover:opacity-70")}><img src={email} alt="" /> Subscribe via Email</button>
        <button type="button" className={clsx(strong, "gap-[4px] hover:opacity-70")}><img src={rss} alt="" /> Do Not Sell My Data</button>
      </div>
    </section>
  );
}
