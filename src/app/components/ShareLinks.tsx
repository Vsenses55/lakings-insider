import facebook from "../../assets/subpages/share-facebook.svg";
import twitter from "../../assets/subpages/share-twitter.svg";
import stumbleupon from "../../assets/subpages/share-stumbleupon.svg";
import emailIcon from "../../assets/subpages/share-email.svg";

export default function ShareLinks({ title }: { title: string }) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(title);
  const link = "flex items-center justify-center min-h-[32px] hover:opacity-70 transition-opacity";

  return (
    <div className="flex gap-[19px] items-center shrink-0">
      <p className="font-['Nunito_Sans',sans-serif] text-[#111] text-[12px] whitespace-nowrap" style={{ fontWeight: 900, fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
        SHARE THIS ARTICLE
      </p>
      <a className={link} target="_blank" rel="noreferrer" aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}>
        <img src={facebook} alt="" />
      </a>
      <a className={link} target="_blank" rel="noreferrer" aria-label="Share on Twitter" href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`}>
        <img src={twitter} alt="" />
      </a>
      {/* StumbleUpon shut down in 2018, so the icon from the design has nowhere to link. */}
      <img src={stumbleupon} alt="" />
      <a className={link} aria-label="Share by email" href={`mailto:?subject=${text}&body=${url}`}>
        <img src={emailIcon} alt="" />
      </a>
    </div>
  );
}
