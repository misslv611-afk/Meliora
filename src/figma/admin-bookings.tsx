const assetPathPrefix = "https://www.figma.com/api/mcp/asset/6c31ef5c-1829-453a-9ebf-827cfe199e1b";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBWrenchGlyph = `${assetPathPrefix}/0775f18c9bdd58f2.svg`;
const imgSystemBHelpGlyph = `${assetPathPrefix}/380fc2704ebaffe8.svg`;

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

export default function AdminMelioraBookingRequests() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex items-start relative size-full" data-node-id="466:2618" data-name="Admin / MELIORA / Booking Requests">
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1350px] items-start pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] relative shrink-0 w-[240px]" data-node-id="466:2619" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:2619;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I466:2619;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2619;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I466:2619;252:204" data-name="Routes">
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:216">
              Booking Requests
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:222">
              Booking Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:228">
              Waiting List
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:2619;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:2619;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:2619;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2619;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I466:2619;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:2619;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="466:2620" data-name="Workspace">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between overflow-clip px-[var(--b\/space\/40,40px)] relative shrink-0 w-full" data-node-id="466:2621" data-name="Top bar">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2622">
            The digital commons
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:2623">{`Laboratory A  /  Admin portal`}</p>
          <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="466:2624" data-name="Notifications">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:2626">
              3 new
            </p>
          </button>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:2627">
            Dr. Elena Morris
          </p>
        </div>
        <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/24,24px)] items-start min-h-px overflow-clip px-[var(--b\/space\/40,40px)] py-[var(--b\/space\/32,32px)] relative w-full" data-node-id="466:2628" data-name="Page body">
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3390">
            ADMIN BOOKING MANAGEMENT
          </p>
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="568:3391">
            Booking Requests
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3392">
            Review the pending request from the shared student prototype. Status changes are reflected in Booking Management.
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 w-full" data-node-id="568:3393" data-name="Request navigation">
            <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[280px]" label="View Booking Management" />
            <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[280px]" label="View Waiting List" />
          </div>
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:3406" data-name="Pending request MEL-2026-002">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] min-w-full relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3407">
              MEL-2026-002
            </p>
            <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3408" data-name="Student identity">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3409">
                Sample Student
              </p>
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3410">
                1VE25CS075
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3411" data-name="Requested laboratory">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3412">
                AI Laboratory
              </p>
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3413">
                PC 02
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3414" data-name="Requested date and times">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3415">
                29 November 2026
              </p>
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3416">
                02:00 PM
              </p>
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:3417">
                03:00 PM
              </p>
            </div>
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3418">
              Pending
            </p>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-full relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[min-content]" data-node-id="568:3419">
              QR not available until confirmed
            </p>
            <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[280px]" label="Review request" />
          </div>
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3429">
            Prototype sample data · No live approval, database or student notification is performed.
          </p>
        </div>
      </div>
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[4px] items-start left-[16px] overflow-clip top-[820px] w-[208px]" data-node-id="466:9727" data-name="Admin / Operations navigation">
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9728" data-name="Nav / PC overview">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9730">
            PC overview
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9732" data-name="Nav / Maintenance">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9734">
            Maintenance
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9736" data-name="Nav / Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9738">
            Sessions
          </p>
        </button>
        <a className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4926" data-name="Nav / Lab Management">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4927">
            Lab Management
          </p>
        </a>
        <button className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4929" data-name="Nav / QR Verification">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4930">
            QR Verification
          </p>
        </button>
        <a className="content-stretch flex h-[44px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4968" data-name="Nav / Reports & Complaints">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4969">{`Reports & Complaints`}</p>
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.