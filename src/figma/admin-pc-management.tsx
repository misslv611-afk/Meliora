const assetPathPrefix = "https://www.figma.com/api/mcp/asset/271281ad-0128-4e98-80a8-2cb500f619ab";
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

export default function AdminMelioraPcManagement() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex items-start relative size-full" data-node-id="466:5404" data-name="Admin / MELIORA / PC Management">
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1220px] items-start pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] relative shrink-0 w-[240px]" data-node-id="466:5405" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:5405;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I466:5405;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5405;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I466:5405;252:204" data-name="Routes">
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:216">
              Booking Requests
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:222">
              Booking Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:228">
              Waiting List
            </p>
          </button>
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5405;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5405;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:5405;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5405;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I466:5405;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5405;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="466:5406" data-name="Workspace">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between overflow-clip px-[var(--b\/space\/40,40px)] relative shrink-0 w-full" data-node-id="466:5407" data-name="Top bar">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5408">
            The digital commons
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:5409">{`Laboratory A  /  Admin portal`}</p>
          <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="466:5410" data-name="Notifications">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5412">
              3 new
            </p>
          </button>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5413">
            Dr. Elena Morris
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/24,24px)] items-start min-h-px overflow-clip px-[var(--b\/space\/40,40px)] py-[var(--b\/space\/32,32px)] relative w-full" data-node-id="466:5414" data-name="Page body">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)]" data-node-id="466:5415" data-name="Page title">
            <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="466:5416">
              ADMIN BOOKING MANAGEMENT
            </p>
            <p className="font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] tracking-[-0.5px] whitespace-nowrap" data-node-id="466:5417">
              PC Management
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] w-[1552px]" data-node-id="466:5418">
              A live view of your workstations, availability and assigned student sessions.
            </p>
          </div>
          <a className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[220px]" data-node-id="466:10795" data-name="View inventory">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I466:10795;70:884">
              View inventory
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I466:10795;70:885" data-name="B/Icon">
              <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I466:10795;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
              </div>
            </div>
          </a>
          <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-center overflow-clip relative shrink-0" data-node-id="466:5419" data-name="PC summary">
            <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:5420" data-name="12 Available">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5421">
                1 Available
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:5422" data-name="18 In use">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5423">
                1 In use
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:5424" data-name="2 Maintenance">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5425">
                0 Maintenance
              </p>
            </div>
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[135px]" data-node-id="466:5426">
              AI Laboratory · 2 PCs
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[var(--b\/space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="466:5427" data-name="Workstation row 0">
            <a className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] h-[190px] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:5428" data-name="PC-01">
              <BIcon className="relative shrink-0 size-[24px]" />
              <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="466:5430" data-name="PC title">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5431">
                  PC-01
                </p>
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:5432" data-name="Available">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5433">
                    Available
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left w-[265px]" data-node-id="466:5434">
                AI Laboratory · Intel Core i7 · 16 GB · RTX 3060
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left w-[299px]" data-node-id="466:5435">
                Next: MEL-2026-001 · 28 Nov, 10:00–11:00 AM
              </p>
            </a>
            <a className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] h-[190px] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="466:5436" data-name="PC-02">
              <BIcon className="relative shrink-0 size-[24px]" />
              <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="466:5438" data-name="PC title">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5439">
                  PC-02
                </p>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/12,12px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:5440" data-name="In use">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5441">
                    In use
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left w-[277px]" data-node-id="466:5442">
                AI Laboratory · Intel Core i5 · 16 GB · 512 GB SSD
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left w-[318px]" data-node-id="466:5443">
                Active: MEL-2026-003 · 27 Nov, 02:00–03:00 PM
              </p>
            </a>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[754px]" data-node-id="466:5444">
            Prototype occupancy: PC 01 available now; PC 02 has an active sample session. Future bookings are shown in Booking Management.
          </p>
        </div>
      </div>
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[4px] items-start left-[16px] overflow-clip top-[820px] w-[208px]" data-node-id="466:9779" data-name="Admin / Operations navigation">
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9780" data-name="Nav / PC overview">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9782">
            PC overview
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9784" data-name="Nav / Maintenance">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9786">
            Maintenance
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9788" data-name="Nav / Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9790">
            Sessions
          </p>
        </button>
        <a className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4950" data-name="Nav / Lab Management">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4951">
            Lab Management
          </p>
        </a>
        <button className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4953" data-name="Nav / QR Verification">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4954">
            QR Verification
          </p>
        </button>
        <a className="content-stretch flex h-[44px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4980" data-name="Nav / Reports & Complaints">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4981">{`Reports & Complaints`}</p>
        </a>
      </div>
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.