const assetPathPrefix = "https://www.figma.com/api/mcp/asset/646821e5-9d0b-4681-8eb5-2797252b0dbf";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;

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

export default function StudentSessionHistory() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] items-start p-[var(--b\/space\/48,48px)] relative size-full" data-node-id="568:2178" data-name="Student / Session History">
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6952" data-name="Student navigation">
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6953" data-name="Brand and workspace">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[240px] overflow-clip relative" data-node-id="568:6954" data-name="Brand">
            <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:6955">
              MELIORA
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[240px] overflow-clip relative" data-node-id="568:6956" data-name="Student identity">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6957">
              Sample Student · 1VE25CS075
            </p>
          </div>
        </div>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6958" data-name="Student sections">
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6959" data-name="Dashboard">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6959;70:894">
              Dashboard
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6965" data-name="Book a Slot">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6965;70:894">
              Book a Slot
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6971" data-name="My Bookings">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6971;70:894">
              My Bookings
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6977" data-name="QR Access">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6977;70:894">
              QR Access
            </p>
          </a>
          <button className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6983" data-name="Session History">
            <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left underline" data-node-id="I568:6983;70:894">
              Session History
            </p>
          </button>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:6989" data-name="My Reports">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6989;70:894">
              My Reports
            </p>
          </a>
          <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Waiting List" />
        </div>
        <div className="bg-[var(--b\/color\/border,#20232a)] h-px relative shrink-0 w-full" data-node-id="568:6995" data-name="Navigation rule" />
      </div>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:6996">
        STUDENT WORKSPACE / SESSION RECORDS
      </p>
      <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="568:6997">
        Session History
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[28px] relative shrink-0 text-[18px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6998">
        Review your laboratory attendance, actual session times and completed work.
      </p>
      <div className="[word-break:break-word] content-start flex flex-wrap font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6999" data-name="Session summary">
        <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start min-w-[260px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:7000" data-name="Active Sessions">
          <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px] w-full" data-node-id="568:7001">
            1
          </p>
          <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:7002">
            Active Sessions
          </p>
        </div>
        <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start min-w-[260px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:7003" data-name="Completed Sessions">
          <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px] w-full" data-node-id="568:7004">
            1
          </p>
          <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:7005">
            Completed Sessions
          </p>
        </div>
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:7147" data-name="History search and filters">
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Search Booking ID" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Filter by date" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Filter by PC" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Session status" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Sort by date" />
      </div>
      <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Clear session filters" />
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start relative shrink-0 w-full" data-node-id="568:7184" data-name="Sessions • descending">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-full" data-node-id="568:7304" data-name="Session 3">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7305">
            MEL-2026-003
          </p>
          <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:7306" data-name="Booking status">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7307">
              Active
            </p>
          </div>
          <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7308" data-name="Scheduled session">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7309" data-name="Lab name">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7310">
                Lab name
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7311">
                AI Laboratory
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7312" data-name="PC number">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7313">
                PC number
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7314">
                PC 02
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7315" data-name="Booking date">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7316">
                Booking date
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7317">
                27 November 2026
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7318" data-name="Scheduled start">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7319">
                Scheduled start
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7320">
                02:00 PM
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7321" data-name="Scheduled end">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7322">
                Scheduled end
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7323">
                03:00 PM
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7324" data-name="Actual attendance">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7325" data-name="Actual check-in">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7326">
                Actual check-in
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7327">
                27 Nov 2026 · 02:01 PM
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7328" data-name="Actual check-out">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7329">
                Actual check-out
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7330">
                Not checked out
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7331" data-name="Session duration">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7332">
                Session duration
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7333">
                Session in progress
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7334" data-name="Session status">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7335">
                Session status
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7336">
                Active lab session
              </p>
            </div>
          </div>
          <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Open Session" />
        </div>
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-full" data-node-id="568:7344" data-name="Session 4">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7345">
            MEL-2026-004
          </p>
          <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:7346" data-name="Booking status">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7347">
              Completed
            </p>
          </div>
          <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7348" data-name="Scheduled session">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7349" data-name="Lab name">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7350">
                Lab name
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7351">
                AI Laboratory
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7352" data-name="PC number">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7353">
                PC number
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7354">
                PC 01
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7355" data-name="Booking date">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7356">
                Booking date
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7357">
                26 November 2026
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7358" data-name="Scheduled start">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7359">
                Scheduled start
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7360">
                09:00 AM
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7361" data-name="Scheduled end">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7362">
                Scheduled end
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7363">
                10:00 AM
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:7364" data-name="Actual attendance">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7365" data-name="Actual check-in">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7366">
                Actual check-in
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7367">
                26 Nov 2026 · 09:02 AM
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7368" data-name="Actual check-out">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7369">
                Actual check-out
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7370">
                26 Nov 2026 · 10:01 AM
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7371" data-name="Session duration">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7372">
                Session duration
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7373">
                59 minutes
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:7374" data-name="Session status">
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:7375">
                Session status
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:7376">
                Session completed
              </p>
            </div>
          </div>
          <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Open Session" />
        </div>
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:7669" data-name="History navigation">
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Back to Student Dashboard" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View All Bookings" />
      </div>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:7682">
        Prototype attendance preview · actual times are illustrative sample values, not live session records.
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / System B / Body large: Font(family: "Manrope", style: Regular, size: 18, weight: 400, lineHeight: 28, letterSpacing: 0), MELIORA / System B / H3: Font(family: "Manrope", style: SemiBold, size: 40, weight: 600, lineHeight: 48, letterSpacing: -0.5), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.