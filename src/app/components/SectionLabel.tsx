type SectionLabelProps = { text: string; as?: "h1" | "h2" };

// Section heading with the short black rule over the full-width grey one.
export default function SectionLabel({ text, as: Tag = "h2" }: SectionLabelProps) {
  return (
    <div className="flex flex-col items-start relative w-full">
      <div aria-hidden="true" className="absolute border-[#999] border-b-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="pb-[10px] relative">
        <div aria-hidden="true" className="absolute border-[#111] border-b-2 border-solid inset-0 pointer-events-none" />
        <Tag className="font-['Flama',sans-serif] leading-[24px] text-[#121212] text-[19px] uppercase" style={{ fontWeight: 700 }}>
          {text}
        </Tag>
      </div>
    </div>
  );
}
