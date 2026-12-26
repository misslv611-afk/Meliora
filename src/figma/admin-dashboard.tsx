const assetPathPrefix = "https://www.figma.com/api/mcp/asset/43acf5a6-67e3-425c-a1f5-bcc508bc2339";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBWrenchGlyph = `${assetPathPrefix}/0775f18c9bdd58f2.svg`;
const imgSystemBHelpGlyph = `${assetPathPrefix}/380fc2704ebaffe8.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Monitor" | "Arrow" | "Check" | "Clock" | "Wrench" | "Help";
};

function BIcon({ className, glyph = "Monitor" }: BIconProps) {
  const isArrow = glyph === "Arrow";
  const isCheck = glyph === "Check";
  const isClock = glyph === "Clock";
  const isHelp = glyph === "Help";
  const isWrench = glyph === "Wrench";
  return (
    <div className={className || "relative size-[24px]"} id={isHelp ? "node-70_740" : isWrench ? "node-70_730" : isClock ? "node-70_726" : isCheck ? "node-70_722" : isArrow ? "node-70_719" : "node-70_715"}>
      {glyph === "Monitor" && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:716" data-name="System B Monitor glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBMonitorGlyph} />
        </div>
      )}
      {isArrow && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:720" data-name="System B Arrow glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph} />
        </div>
      )}
      {isCheck && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:723" data-name="System B Check glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBCheckGlyph} />
        </div>
      )}
      {isClock && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:727" data-name="System B Clock glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBClockGlyph} />
        </div>
      )}
      {isWrench && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:731" data-name="System B Wrench glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBWrenchGlyph} />
        </div>
      )}
      {isHelp && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:741" data-name="System B Help glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBHelpGlyph} />
        </div>
      )}
    </div>
  );
}

export default function AdminMelioraAdminDashboard() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex items-start relative size-full" data-node-id="466:2386" data-name="Admin / MELIORA / Admin Dashboard">
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1350px] items-start pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] relative shrink-0 w-[240px]" data-node-id="466:2387" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:2387;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I466:2387;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2387;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I466:2387;252:204" data-name="Routes">
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:216">
              Booking Requests
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:222">
              Booking Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:228">
              Waiting List
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2387;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2387;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:2387;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2387;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I466:2387;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2387;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="466:2388" data-name="Workspace">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between overflow-clip px-[var(--b\/space\/40,40px)] relative shrink-0 w-full" data-node-id="466:2389" data-name="Top bar">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2390">
            The digital commons
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:2391">{`Laboratory A  /  Admin portal`}</p>
          <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="466:2392" data-name="Notifications">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:2394">
              3 new
            </p>
          </button>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2395">
            Dr. Elena Morris
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/24,24px)] items-start min-h-px overflow-clip px-[var(--b\/space\/40,40px)] py-[var(--b\/space\/32,32px)] relative w-full" data-node-id="466:2396" data-name="Page body">
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[1600px]" data-node-id="466:2397" data-name="Overview heading">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2398" data-name="Title">
              <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="466:2399">
                ADMIN BOOKING MANAGEMENT
              </p>
              <p className="font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] tracking-[-0.5px]" data-node-id="466:2400">
                Admin Dashboard
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px]" data-node-id="466:2401">
                Your laboratory overview, booking activity and student session management.
              </p>
            </div>
            <a className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[220px]" data-node-id="466:2402" data-name="Review requests">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I466:2402;70:884">
                Review requests
              </p>
              <div className="relative shrink-0 size-[24px]" data-node-id="I466:2402;70:885" data-name="B/Icon">
                <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I466:2402;70:885;70:720" data-name="System B Arrow glyph">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
                </div>
              </div>
            </a>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="466:2403" data-name="Laboratory statistics">
            <a className="bg-[var(--b\/color\/surface,white)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2404" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2404;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2404;252:269">
                  Across 1 laboratory
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2404;252:270">
                2
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2404;252:271">
                Total PCs
              </p>
            </a>
            <a className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2405" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2405;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2405;252:269">
                  Ready to book
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2405;252:270">
                1
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2405;252:271">
                Available PCs
              </p>
            </a>
            <a className="bg-[var(--b\/color\/surface,white)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2406" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2406;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2406;252:269">
                  Current sample sessions
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2406;252:270">
                1
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2406;252:271">
                Active Sessions
              </p>
            </a>
            <a className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2407" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2407;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2407;252:269">
                  Shared sample dataset
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2407;252:270">
                5
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2407;252:271">
                Total Bookings
              </p>
            </a>
            <a className="bg-[var(--b\/color\/surface,white)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2408" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2408;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2408;252:269">
                  Confirmed future sessions
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2408;252:270">
                1
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2408;252:271">
                Upcoming Bookings
              </p>
            </a>
            <a className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start min-w-px px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2409" data-name="MELIORA Admin / Statistic card">
              <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I466:2409;252:264" data-name="Indicator">
                <BIcon className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2409;252:269">
                  4 eligible to promote
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] text-left tracking-[-0.5px] whitespace-nowrap" data-node-id="I466:2409;252:270">
                6
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2409;252:271">
                Students in Waiting List
              </p>
            </a>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="466:2410" data-name="Live booking overview">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[976px]" data-node-id="466:2411" data-name="Shared student bookings">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] min-w-full relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:5683">
                Student Booking Overview
              </p>
              <div className="content-stretch flex gap-[var(--b\/space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="568:5684" data-name="Sample booking 1">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5685" data-name="Booking identity">
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:5686">
                    MEL-2026-001
                  </p>
                  <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:5687">
                    Sample Student / PC 01
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5688">
                  Confirmed
                </p>
                <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[176px]" data-node-id="568:5689" data-name="View Details">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:5689;70:894">
                    View Details
                  </p>
                  <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
                </button>
              </div>
              <div className="content-stretch flex gap-[var(--b\/space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="568:5695" data-name="Sample booking 2">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5696" data-name="Booking identity">
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:5697">
                    MEL-2026-002
                  </p>
                  <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:5698">
                    Sample Student / PC 02
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5699">
                  Pending
                </p>
                <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[176px]" data-node-id="568:5700" data-name="View Details">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:5700;70:894">
                    View Details
                  </p>
                  <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
                </button>
              </div>
              <div className="content-stretch flex gap-[var(--b\/space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="568:5706" data-name="Sample booking 3">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5707" data-name="Booking identity">
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:5708">
                    MEL-2026-003
                  </p>
                  <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:5709">
                    Sample Student / PC 02
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:5710">
                  Active
                </p>
                <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[176px]" data-node-id="568:5711" data-name="View Details">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:5711;70:894">
                    View Details
                  </p>
                  <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
                </button>
              </div>
              <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[264px]" data-node-id="568:5717" data-name="Booking Management">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:5717;70:894">
                  Booking Management
                </p>
                <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
              </a>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] self-stretch shrink-0 w-[600px]" data-node-id="466:2439" data-name="PC Availability Overview">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2440">
                PC Availability Overview
              </p>
              <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="466:2441" data-name="Capacity">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="466:2442">
                  1
                </p>
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:2443" data-name="Available now">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2444">
                    Available now
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--b\/space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="466:2445" data-name="Capacity bar">
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[20px] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[266px]" data-node-id="466:2446" data-name="1 available PC" />
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[20px] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[266px]" data-node-id="466:2447" data-name="1 in-use PC" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[266px]" data-node-id="466:2448">
                PC 01 available · PC 02 active / MEL-2026-003
              </p>
              <a className="[word-break:break-word] block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2449">
                <p className="leading-[20px]">View PC Management →</p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="466:2450" data-name="Schedule and queue">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[976px]" data-node-id="466:2451" data-name="Current lab session and next booking">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] min-w-full relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:5723">
                Lab sessions · 27 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:5724">
                MEL-2026-003 / AI Laboratory / PC 02
              </p>
              <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-full relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[min-content]" data-node-id="568:5725">
                Sample Student · 02:00 PM–03:00 PM · Check-in 02:01 PM
              </p>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] min-w-full relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:5726">
                Active lab session
              </p>
              <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[272px]" data-node-id="568:5727" data-name="Open current session">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:5727;70:894">
                  Open current session
                </p>
                <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
              </button>
              <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-full relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[min-content]" data-node-id="568:5733">
                Next confirmed: MEL-2026-001 · PC 01 · 28 Nov, 10:00–11:00 AM
              </p>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] self-stretch shrink-0 w-[600px]" data-node-id="466:2480" data-name="Waiting List Overview">
              <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[552px]" data-node-id="466:2481" data-name="Queue header">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2482">
                  Waiting List Overview
                </p>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:2483" data-name="06">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2484">
                    06
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2485">
                4 students currently match an available workstation.
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:2486">{`1  Noah Williams | due 24 Nov | joined 22 Nov 15:10`}</p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:2487">{`2  Amelia Davis | due 24 Nov | joined 22 Nov 18:30`}</p>
              <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[300px]" data-node-id="466:2488" data-name="Manage waiting list">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I466:2488;70:894">
                  Manage waiting list
                </p>
                <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
              </a>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[var(--b\/space\/24,24px)] items-center overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="466:2489" data-name="Daily intelligence">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2490" data-name="Upcoming Project Deadlines">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="466:2491">
                Upcoming Project Deadlines
              </p>
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] whitespace-pre" data-node-id="466:2492">{`Tomorrow  ·  Aanya Sharma  ·  ML research prototype`}</p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] whitespace-pre" data-node-id="466:2493">{`26 Nov  ·  Lucas Chen  ·  Urban digital twin`}</p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] whitespace-pre" data-node-id="466:2494">{`27 Nov  ·  Noah Williams  ·  Neural renderer`}</p>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:2495" data-name="Recent Admin Activity">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="466:2496">
                Recent Admin Activity
              </p>
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="466:2497">
                10:42 · BR-2043 approved · PC-02 assigned
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] whitespace-pre" data-node-id="466:2498">{`10:31  ·  BR-2039 promoted  ·  Liam Taylor`}</p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] whitespace-pre" data-node-id="466:2499">{`10:18  ·  BR-2040 priority updated  ·  91 → 94`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[4px] items-start left-[16px] overflow-clip top-[820px] w-[208px]" data-node-id="466:9714" data-name="Admin / Operations navigation">
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9715" data-name="Nav / PC overview">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9717">
            PC overview
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9719" data-name="Nav / Maintenance">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9721">
            Maintenance
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9723" data-name="Nav / Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9725">
            Sessions
          </p>
        </button>
        <a className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4920" data-name="Nav / Lab Management">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4921">
            Lab Management
          </p>
        </a>
        <button className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4923" data-name="Nav / QR Verification">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4924">
            QR Verification
          </p>
        </button>
      </div>
      <a className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[16px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[1060px] w-[208px]" data-node-id="542:5237" data-name="Reports & Complaints">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I542:5237;70:894">{`Reports & Complaints`}</p>
        <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
      </a>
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / H3: Font(family: "Manrope", style: SemiBold, size: 40, weight: 600, lineHeight: 48, letterSpacing: -0.5), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.