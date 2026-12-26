const assetPathPrefix = "https://www.figma.com/api/mcp/asset/410fb655-d8cd-44c3-b181-964c226e2ae2";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgStudentDetailsIcon = `${assetPathPrefix}/ef617e82bbe6d766.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Arrow";
};

function BIcon({ className, glyph = "Arrow" }: BIconProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="70:719">
      <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:720" data-name="System B Arrow glyph">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph} />
      </div>
    </div>
  );
}

type BButtonProps = {
  className?: string;
  appearance?: "Primary" | "Secondary";
  label?: string;
  state?: "Default";
};

function BButton({ className, appearance = "Primary", label = "Book a slot", state = "Default" }: BButtonProps) {
  const isPrimaryAndDefault = appearance === "Primary" && state === "Default";
  const isSecondaryAndDefault = appearance === "Secondary" && state === "Default";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] w-[256px] `}${isSecondaryAndDefault ? String.raw`bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid` : String.raw`bg-[var(--b\/color\/action,#20232a)]`}`} id={isSecondaryAndDefault ? "node-70_893" : "node-70_883"}>
      {isPrimaryAndDefault && (
        <>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)]" data-node-id="70:884">
            {label}
          </p>
          <div className="relative shrink-0 size-[24px]" data-node-id="70:885" data-name="B/Icon">
            <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I70:885;70:720" data-name="System B Arrow glyph">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
            </div>
          </div>
        </>
      )}
      {isSecondaryAndDefault && (
        <>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)]" data-node-id="70:894">
            {label}
          </p>
          <BIcon className="relative shrink-0 size-[24px]" />
        </>
      )}
    </div>
  );
}

export default function StudentSubmitAReport() {
  return (
    <div className="bg-[var(--b\/palette\/pure-white,white)] relative size-full" data-node-id="542:2794" data-name="Student / Submit a Report">
      <div className="absolute h-[88px] left-0 top-0 w-[1440px]" data-node-id="542:2820" data-name="Navigation">
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[40px] left-[72px] text-[32px] text-[color:var(--a\/color\/action,#750a1a)] top-[23px] tracking-[0.5px] w-[180px]" data-node-id="542:2821">
          MELIORA
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[87px] w-[1296px]" data-node-id="542:2822" data-name="Navigation rule" />
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['SirinStencil:Regular'] h-[44px] justify-center leading-[0] left-[330px] not-italic text-[20px] text-[color:var(--a\/color\/action,#750a1a)] top-[44px] w-[134px]" data-node-id="542:2823">
          <p className="leading-[1.45]">Overview</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Sunshiney:Regular'] h-[44px] justify-center leading-[0] left-[488px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[107px]" data-node-id="542:2824">
          <p className="leading-[1.45]">Book a PC</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['ZCOOL_KuaiLe:Regular'] h-[44px] justify-center leading-[0] left-[619px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[149px]" data-node-id="542:2825">
          <p className="leading-[1.45]">My Bookings</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Supermercado:Regular'] h-[44px] justify-center leading-[0] left-[792px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[245px]" data-node-id="542:2826">
          <p className="leading-[1.45]">Live PC Availability</p>
        </a>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Spirax:Regular'] h-[44px] justify-center leading-[0] left-[1061px] not-italic text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[173px]" data-node-id="542:2827">
          <p className="leading-[1.45]">{`Help & Support`}</p>
        </button>
        <div className="absolute bg-[var(--a\/color\/maintenance,#750a1a)] h-[2px] left-[330px] top-[63px] w-[72px]" data-node-id="542:2828" data-name="Current page indicator" />
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Vast_Shadow:Regular'] h-[44px] justify-center leading-[0] left-[1240px] not-italic text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[96px]" data-node-id="542:2829">
          <p className="leading-[1.45]">Student details</p>
        </button>
        <div className="absolute left-[1344px] size-[24px] top-[32px]" data-node-id="542:2830" data-name="Student details icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStudentDetailsIcon} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] tracking-[0.5px] w-[900px]" data-node-id="542:2833">
        STUDENT SUPPORT / MELIORA
      </p>
      <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[72px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[158px] tracking-[-0.5px] w-[1100px]" data-node-id="542:2834">
        Submit a Report
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[72px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[238px] w-[1220px]" data-node-id="542:2835">
        Tell us what happened. Your report helps keep our shared lab running smoothly.
      </p>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[72px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[220px]" data-node-id="542:2836">
        <p className="leading-[20px]">← Dashboard</p>
      </a>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[360px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[292px] w-[260px]" data-node-id="542:2838">
        Submit a Report
      </p>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[672px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[240px]" data-node-id="542:2839">
        <p className="leading-[20px]">My Reports</p>
      </a>
      <div className="absolute bg-[var(--b\/palette\/deep-charcoal,#20232a)] h-[2px] left-[360px] top-[322px] w-[142px]" data-node-id="542:2841" data-name="Current report tab" />
      <button className="absolute block cursor-pointer h-[132px] left-[72px] top-[366px] w-[440px]" data-node-id="542:2842" data-name="Report category *">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I542:2842;70:911">
          Report category *
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I542:2842;70:912" data-name="Input surface" />
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I542:2842;70:913">
          Hardware issue
        </p>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I542:2842;70:914">
          Required · choose the closest category
        </p>
      </button>
      <button className="absolute block cursor-pointer h-[132px] left-[536px] top-[366px] w-[440px]" data-node-id="542:2874" data-name="Priority *">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I542:2874;70:911">
          Priority *
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I542:2874;70:912" data-name="Input surface" />
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I542:2874;70:913">
          High
        </p>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I542:2874;70:914">
          Required · choose the impact
        </p>
      </button>
      <button className="absolute block cursor-pointer h-[132px] left-[72px] top-[514px] w-[440px]" data-node-id="542:2897" data-name="Complaint title *">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I542:2897;70:911">
          Complaint title *
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I542:2897;70:912" data-name="Input surface" />
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I542:2897;70:913">
          PC 01 keyboard not responding
        </p>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I542:2897;70:914">
          Required · a clear, brief summary
        </p>
      </button>
      <button className="absolute block cursor-pointer h-[132px] left-[536px] top-[514px] w-[440px]" data-node-id="542:2917" data-name="Related PC">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I542:2917;70:911">
          Related PC
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I542:2917;70:912" data-name="Input surface" />
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I542:2917;70:913">
          PC 01
        </p>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I542:2917;70:914">
          Select a workstation or Not applicable
        </p>
      </button>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[72px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[666px] w-[904px]" data-node-id="542:2937">
        Detailed description *
      </p>
      <button className="absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[140px] left-[72px] overflow-clip top-[698px] w-[904px]" data-node-id="542:2938" data-name="Detailed description">
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[15px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[15px] w-[872px]" data-node-id="542:2939">
          Several keys on PC 01 do not respond during my booked session. Restarting did not fix the issue.
        </p>
      </button>
      <button className="absolute block cursor-pointer h-[132px] left-[72px] top-[870px] w-[440px]" data-node-id="542:2955" data-name="Related booking (optional)">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I542:2955;70:911">
          Related booking (optional)
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I542:2955;70:912" data-name="Input surface" />
        <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I542:2955;70:913">
          BK-261123-01 · 23 Nov, 10:00–12:00
        </p>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I542:2955;70:914">
          Only your bookings are listed
        </p>
      </button>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[536px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[870px] w-[440px]" data-node-id="542:2975">
        Evidence attachment (optional)
      </p>
      <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[536px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[898px] w-[440px]" label="Choose evidence" />
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[536px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[966px] tracking-[0.5px] w-[440px]" data-node-id="542:2981">
        No file selected
      </p>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[536px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1002px] tracking-[0.5px] w-[440px]" data-node-id="542:2997">
        Images: JPG, PNG or WEBP · Maximum 5 MB
      </p>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[410px] left-[1000px] overflow-clip text-[color:var(--b\/color\/text,#20232a)] top-[366px] w-[368px]" data-node-id="542:2998" data-name="Report guidance">
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-[24px] text-[24px] top-[24px] w-[320px]" data-node-id="542:2999">
          A better lab, together.
        </p>
        <div className="absolute font-['Manrope:Regular'] font-normal leading-[0] left-[24px] text-[16px] top-[110px] w-[320px] whitespace-pre-wrap" data-node-id="542:3000">
          <p className="leading-[24px] mb-0">1. Describe the issue clearly.</p>
          <p className="leading-[24px] mb-0">​</p>
          <p className="leading-[24px] mb-0">2. Add a booking or PC if relevant.</p>
          <p className="leading-[24px] mb-0">​</p>
          <p className="leading-[24px]">3. Follow the response in My Reports.</p>
        </div>
        <div className="absolute font-['Manrope:SemiBold'] font-semibold leading-[0] left-[24px] text-[14px] top-[318px] w-[320px]" data-node-id="542:3001">
          <p className="leading-[20px] mb-0">Urgent safety issue?</p>
          <p className="leading-[20px]">Contact the lab administrator directly.</p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1058px] tracking-[0.5px] w-[904px]" data-node-id="542:3002">
        Your report is linked to Sample Student · 1VE25CS075.
      </p>
      <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[72px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[1106px] w-[280px]" label="Submit Report" />
      <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[376px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[1106px] w-[240px]" label="Cancel" />
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1248px] tracking-[0.5px] w-[1296px]" data-node-id="542:3025">
        Prototype preview · selections demonstrate the report flow; no files are uploaded.
      </p>
    </div>
  );
}
SUPER CRITICAL: The generated React+Tailwind code MUST be converted to match the target project's technology stack and styling system.
1. Analyze the target codebase to identify: technology stack, styling approach, component patterns, and design tokens
2. Convert React syntax to the target framework/library
3. Transform all Tailwind classes to the target styling system while preserving exact visual design
4. Follow the project's existing patterns and conventions
DO NOT install any Tailwind as a dependency unless the user instructs you to do so.

Node ids have been added to the code as data attributes, e.g. `data-node-id="1:2"`.
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Input
**Node ID:** 70:930

System B only. Default, Focus, Error, Disabled. Label + Value text properties.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.