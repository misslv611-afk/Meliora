const assetPathPrefix = "https://www.figma.com/api/mcp/asset/4ba87603-7ec5-4b0d-a43d-9a5471a4127c";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBWrenchGlyph = `${assetPathPrefix}/0775f18c9bdd58f2.svg`;
const imgSystemBChevronGlyph = `${assetPathPrefix}/dfb474d829a50c87.svg`;
const imgSystemBHelpGlyph = `${assetPathPrefix}/380fc2704ebaffe8.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Monitor" | "Arrow" | "Check" | "Clock" | "Wrench" | "Chevron" | "Help";
};

function BIcon({ className, glyph = "Monitor" }: BIconProps) {
  const isArrow = glyph === "Arrow";
  const isCheck = glyph === "Check";
  const isChevron = glyph === "Chevron";
  const isClock = glyph === "Clock";
  const isHelp = glyph === "Help";
  const isWrench = glyph === "Wrench";
  return (
    <div className={className || "relative size-[24px]"} id={isHelp ? "node-70_740" : isChevron ? "node-70_737" : isWrench ? "node-70_730" : isClock ? "node-70_726" : isCheck ? "node-70_722" : isArrow ? "node-70_719" : "node-70_715"}>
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
      {isChevron && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:738" data-name="System B Chevron glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBChevronGlyph} />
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

type BButtonProps = {
  className?: string;
  appearance?: "Secondary";
  label?: string;
  state?: "Default";
};

function BButton({ className, appearance = "Secondary", label = "Book a slot", state = "Default" }: BButtonProps) {
  return (
    <div className={className || "bg-[var(--b\\/color\\/secondary,#c5e2f5)] border border-[var(--b\\/color\\/border,#20232a)] border-solid content-stretch flex gap-[12px] h-[var(--b\\/control\\/56,56px)] items-center px-[var(--b\\/space\\/24,24px)] relative rounded-[var(--b\\/radius\\/2,2px)] w-[256px]"} data-node-id="70:893">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)]" data-node-id="70:894">
        {label}
      </p>
      <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
    </div>
  );
}

export default function AdminMelioraWaitingListManagement() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex items-start relative size-full" data-node-id="466:3971" data-name="Admin / MELIORA / Waiting List Management">
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1350px] items-start pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] relative shrink-0 w-[240px]" data-node-id="466:3972" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:3972;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I466:3972;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:3972;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I466:3972;252:204" data-name="Routes">
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:216">
              Booking Requests
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:222">
              Approved Bookings
            </p>
          </button>
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:228">
              Waiting List
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:3972;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:3972;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:3972;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:3972;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I466:3972;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:3972;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="466:3973" data-name="Workspace">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between overflow-clip px-[var(--b\/space\/40,40px)] relative shrink-0 w-full" data-node-id="466:3974" data-name="Top bar">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:3975">
            The digital commons
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:3976">{`Laboratory A  /  Admin portal`}</p>
          <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="466:3977" data-name="Notifications">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:3979">
              3 new
            </p>
          </button>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:3980">
            Dr. Elena Morris
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/24,24px)] items-start min-h-px overflow-clip px-[var(--b\/space\/40,40px)] py-[var(--b\/space\/32,32px)] relative w-full" data-node-id="466:3981" data-name="Page body">
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[1600px]" data-node-id="466:3982" data-name="Page heading">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)]" data-node-id="466:3983" data-name="Page title">
              <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="466:3984">
                ADMIN BOOKING MANAGEMENT
              </p>
              <p className="font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] tracking-[-0.5px] whitespace-nowrap" data-node-id="466:3985">
                Waiting List Management
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] w-[1120px]" data-node-id="466:3986">
                Manage students waiting for a PC slot and promote requests when availability opens.
              </p>
            </div>
            <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[220px]" data-node-id="466:3987" data-name="Recalculate Priority">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I466:3987;70:894">
                Recalculate Priority
              </p>
              <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            </button>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/16,16px)] items-center overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:3988" data-name="Queue summary">
            <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:3989" data-name="Students waiting">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:3990">
                7
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:3991">
                Students waiting
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:3992" data-name="Eligible for promotion">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:3993">
                4
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:3994">
                Eligible for promotion
              </p>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:3995" data-name="Average waiting time">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:3996">
                11:00
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:3997">
                Demo snapshot time
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/pale-coral,#f1b9b5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:3998" data-name="Critical deadlines">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:3999">
                2
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:4000">
                Critical deadlines
              </p>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:4001" data-name="Promoted this week">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:4002">
                4
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:4003">
                Promoted this week
              </p>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[253.3px]" data-node-id="466:4004" data-name="Available PCs">
              <p className="leading-[48px] relative shrink-0 text-[40px] tracking-[-0.5px]" data-node-id="466:4005">
                1
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px]" data-node-id="466:4006">
                Available PCs
              </p>
            </div>
          </div>
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[1600px]" data-node-id="466:4007" data-name="Priority logic">
            <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[1552px]" data-node-id="466:4008" data-name="Priority explanation">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4009">
                A fairer queue. An earlier opportunity.
              </p>
              <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4010" data-name="Auto-priority enabled">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4011">
                  Auto-priority enabled
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4012">
              Nearest project deadline first. Equal deadlines use the earlier joining time.
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4013">{`Priority is recalculated from each active record's deadline and joining time. Waiting duration is informational only.`}</p>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[1600px]" data-node-id="466:4014" data-name="Search and filters">
            <button className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] h-[56px] items-center overflow-clip pl-[var(--b\/space\/16,16px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left w-[536px] whitespace-nowrap" data-node-id="466:4015" data-name="Search requests">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px]" data-node-id="466:4016">
                ⌕
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px]" data-node-id="466:4017">
                Exact booking ID, student or PC
              </p>
            </button>
            <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[168px]" data-node-id="466:4018" data-name="Filters">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I466:4018;70:894">
                Filters
              </p>
              <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            </button>
            <button className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] h-[56px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0" data-node-id="466:4019" data-name="Sort priority">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4020">
                Highest Priority
              </p>
              <BIcon className="relative shrink-0 size-[24px]" glyph="Chevron" />
            </button>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4022">
              Updated just now
            </p>
          </div>
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[1600px]" data-node-id="466:4023" data-name="Priority waiting list / Highest Priority">
            <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex h-[64px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4024" data-name="Queue headers">
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[82px]" data-node-id="466:4025" data-name="Queue column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[70px]" data-node-id="466:4026">
                  Queue
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[100px]" data-node-id="466:4027" data-name="Request ID column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[88px]" data-node-id="466:4028">
                  Request ID
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[156px]" data-node-id="466:4029" data-name="Student Name column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[144px]" data-node-id="466:4030">
                  Student Name
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[100px]" data-node-id="466:4031" data-name="Student ID column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[88px]" data-node-id="466:4032">
                  Student ID
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[176px]" data-node-id="466:4033" data-name="Project Name column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[164px]" data-node-id="466:4034">
                  Project Name
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="466:4035" data-name="Project Deadline column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[108px]" data-node-id="466:4036">
                  Project Deadline
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="466:4037" data-name="Requested Slot column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[108px]" data-node-id="466:4038">
                  Requested Slot
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[100px]" data-node-id="466:4039" data-name="Joining Time column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[88px]" data-node-id="466:4040">
                  Joining Time
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[116px]" data-node-id="466:4041" data-name="Waiting Duration column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[104px]" data-node-id="466:4042">
                  Waiting Duration
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[100px]" data-node-id="466:4043" data-name="Priority Score column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[88px]" data-node-id="466:4044">
                  Deadline Rank
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[48px] items-start justify-center overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4045" data-name="Actions column">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[270px]" data-node-id="466:4046">
                  Actions
                </p>
              </div>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4047" data-name="BR-2038">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4048">
                1
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4049">
                BR-2038
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4050">
                Noah Williams
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4051">
                CS-22019
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4052">
                Neural renderer
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4053">
                24 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4054">
                13:00–15:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4055">
                22 Nov 15:10
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4056">
                19h 50m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4057">
                1
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4058" data-name="Queue actions BR-2038">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4059" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4060">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4061">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4062">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4063" data-name="Eligible for Promotion">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4064">
                    Eligible for Promotion
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/palette\/pure-white,white)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4083" data-name="BR-2037">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4084">
                2
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4085">
                BR-2037
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4086">
                Amelia Davis
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4087">
                DS-22072
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4088">
                AI health assistant
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4089">
                24 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4090">
                14:00–16:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4091">
                22 Nov 18:30
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4092">
                16h 30m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4093">
                2
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4094" data-name="Queue actions BR-2037">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4095" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4096">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4097">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4098">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4099" data-name="Eligible for Promotion">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4100">
                    Eligible for Promotion
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4101" data-name="BR-2036">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4102">
                3
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4103">
                BR-2036
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4104">
                James Wilson
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4105">
                AR-23024
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4106">
                Immersive archives
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4107">
                26 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4108">
                13:00–15:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4109">
                22 Nov 19:10
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4110">
                15h 50m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4111">
                3
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4112" data-name="Queue actions BR-2036">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4113" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4114">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4115">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4116">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4117" data-name="Waiting">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4118">
                    Eligible for Promotion
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/palette\/pure-white,white)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4119" data-name="BR-2035">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4120">
                4
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4121">
                BR-2035
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4122">
                Sofia Garcia
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4123">
                CS-23011
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4124">
                Open learning toolkit
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4125">
                27 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4126">
                15:00–17:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4127">
                22 Nov 21:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4128">
                14h 00m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4129">
                4
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4130" data-name="Queue actions BR-2035">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4131" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4132">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4133">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4134">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4135" data-name="Waiting">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4136">
                    Eligible for Promotion
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4137" data-name="BR-2034">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4138">
                5
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4139">
                BR-2034
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4140">
                Henry Lee
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4141">
                DS-22035
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4142">
                Traffic prediction
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4143">
                29 Nov 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4144">
                09:00–11:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4145">
                23 Nov 03:40
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4146">
                7h 20m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4147">
                5
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4148" data-name="Queue actions BR-2034">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4149" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4150">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4151">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4152">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4153" data-name="Waiting">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4154">
                    Availability checked on promotion
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/palette\/pure-white,white)] content-stretch flex h-[76px] items-center overflow-clip px-[var(--b\/space\/24,24px)] relative shrink-0" data-node-id="466:4155" data-name="BR-2033">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[82px]" data-node-id="466:4156">
                6
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4157">
                BR-2033
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[156px]" data-node-id="466:4158">
                Chloe Brown
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4159">
                CS-23044
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[176px]" data-node-id="466:4160">
                Study together
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4161">
                02 Dec 2026
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[120px]" data-node-id="466:4162">
                11:00–13:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4163">
                23 Nov 06:30
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] w-[116px]" data-node-id="466:4164">
                4h 30m
              </p>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[100px]" data-node-id="466:4165">
                6
              </p>
              <div className="content-stretch flex flex-col gap-[var(--b\/space\/4,4px)] items-start overflow-clip relative shrink-0 w-[282px]" data-node-id="466:4166" data-name="Queue actions BR-2033">
                <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[var(--b\/space\/16,16px)] items-center leading-[0] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:4167" data-name="Request actions">
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4168">
                    <p className="leading-[18px]">View Request</p>
                  </button>
                  <button className="block font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[14px]" data-node-id="466:4169">
                    <p className="leading-[20px]">Promote →</p>
                  </button>
                  <button className="block font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[12px]" data-node-id="466:4170">
                    <p className="leading-[18px]">Remove</p>
                  </button>
                </div>
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4171" data-name="Waiting">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4172">
                    Availability checked on promotion
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center justify-between overflow-clip relative shrink-0 w-[1600px]" data-node-id="466:4923" data-name="Queue footer">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4924">
              Active queue · Sorted by selected priority · Recalculated with booking decisions
            </p>
            <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="466:4925" data-name="Queue legend">
              <div className="bg-[var(--b\/palette\/pale-coral,#f1b9b5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4926" data-name="Critical">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4927">
                  Critical
                </p>
              </div>
              <div className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4928" data-name="High">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4929">
                  High
                </p>
              </div>
              <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4930" data-name="Medium">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4931">
                  Medium
                </p>
              </div>
              <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-center overflow-clip px-[var(--b\/space\/8,8px)] py-[var(--b\/space\/4,4px)] relative rounded-[var(--b\/radius\/999,999px)] shrink-0" data-node-id="466:4932" data-name="Normal">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:4933">
                  Normal
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="688:5158" data-name="Current student waiting-list preview">
            <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-[936px]" data-node-id="688:5159" data-name="Current student waiting request">
              <div className="[word-break:break-word] h-[48px] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[936px]" data-node-id="688:5160" data-name="Waiting list heading">
                <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-0 text-[24px] top-0 w-[480px]" data-node-id="688:5161">
                  Current waiting request
                </p>
                <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[804px] text-[12px] top-[10px] tracking-[0.5px] w-[132px]" data-node-id="688:5162">
                  01 REQUEST
                </p>
              </div>
              <div className="bg-[var(--b\/color\/background,white)] border-[length:var(--b\/border\/1,1px)] border-[var(--b\/color\/border,#20232a)] border-solid h-[280px] overflow-clip relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[936px]" data-node-id="688:5163" data-name="PC-01 waiting request">
                <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[48px] left-[31px] text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[23px] tracking-[-0.5px] w-[180px]" data-node-id="688:5164">
                  PC-02
                </p>
                <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] h-[32px] left-[259px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[31px] w-[172px]" data-node-id="688:5165" data-name="Waiting status">
                  <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[18px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[7px] tracking-[0.5px] w-[136px]" data-node-id="688:5166">
                    WAITING
                  </p>
                </div>
                <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[79px] w-[440px]" data-node-id="688:5167">
                  AI Laboratory / Preferred workstation
                </p>
                <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[127px] w-[440px]" data-node-id="688:5168">
                  30 Nov 2026
                </p>
                <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[159px] w-[440px]" data-node-id="688:5169">
                  13:00–14:00 IST
                </p>
                <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[197px] w-[440px]" data-node-id="688:5170">
                  I’ll be notified when a slot opens.
                </p>
                <button className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] block border-[length:var(--b\/border\/1,1px)] border-[var(--controls\/2002-525\/outline,#20232a00)] border-solid cursor-pointer h-[36px] left-[31px] overflow-clip rounded-[var(--b\/radius\/8,8px)] top-[229px] w-[252px]" data-node-id="688:5171" data-name="Remove waiting-list button">
                  <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[15px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[7px] w-[220px]" data-node-id="688:5172">
                    Remove from Waiting List
                  </p>
                </button>
                <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[232px] left-[519px] overflow-clip rounded-[var(--b\/radius\/12,12px)] top-[23px] w-[384px]" data-node-id="688:5173" data-name="Queue position progress">
                  <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[20px] tracking-[0.5px] w-[336px]" data-node-id="688:5174">
                    YOUR PLACE IN LINE
                  </p>
                  <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[24px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[-0.5px] w-[336px]" data-node-id="688:5175">
                    Position #7
                  </p>
                  <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[24px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] w-[336px]" data-node-id="688:5176">
                    6 students ahead of you
                  </p>
                  <div className="absolute bg-[var(--b\/color\/background,white)] h-[3px] left-[38px] top-[176px] w-[300px]" data-node-id="688:5177" data-name="Queue track" />
                  <div className="absolute bg-[var(--b\/color\/action,#20232a)] h-[3px] left-[38px] top-[176px] w-[150px]" data-node-id="688:5178" data-name="Progress to your position" />
                  <div className="absolute bg-[var(--b\/color\/background,white)] left-[24px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:5179" data-name="Next in line">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:5180">
                      6
                    </p>
                  </div>
                  <div className="absolute bg-[var(--b\/color\/action,#20232a)] left-[174px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:5181" data-name="Your position">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/inverse,white)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:5182">
                      7
                    </p>
                  </div>
                  <div className="absolute bg-[var(--b\/color\/background,white)] left-[324px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:5183" data-name="Later in queue">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:5184">
                      8
                    </p>
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[80px]" data-node-id="688:5185">
                    AHEAD
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[174px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[80px]" data-node-id="688:5186">
                    YOU
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[300px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[60px]" data-node-id="688:5187">
                    LATER
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="688:5188" data-name="Current student request controls">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5189">
                Current student request
              </p>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5190">
                Sample Student · 1VE25CS075
              </p>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5191">
                This request is waiting, not confirmed. A slot offer must pass availability and booking checks before a session QR is issued.
              </p>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Preview availability update" />
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Review PC availability" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[4px] items-start left-[16px] overflow-clip top-[820px] w-[208px]" data-node-id="466:9740" data-name="Admin / Operations navigation">
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9741" data-name="Nav / PC overview">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9743">
            PC overview
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9745" data-name="Nav / Maintenance">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9747">
            Maintenance
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9749" data-name="Nav / Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9751">
            Sessions
          </p>
        </button>
        <a className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4932" data-name="Nav / Lab Management">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4933">
            Lab Management
          </p>
        </a>
        <button className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4935" data-name="Nav / QR Verification">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4936">
            QR Verification
          </p>
        </button>
        <a className="content-stretch flex h-[44px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4971" data-name="Nav / Reports & Complaints">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4972">{`Reports & Complaints`}</p>
        </a>
      </div>
    </div>
  );
}
