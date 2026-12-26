const assetPathPrefix = "https://www.figma.com/api/mcp/asset/3e611c69-aa73-48c4-be60-44a6834d144c";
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

export default function AdminMelioraBookingManagement() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex items-start relative size-full" data-node-id="466:5252" data-name="Admin / MELIORA / Booking Management">
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1220px] items-start pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] relative shrink-0 w-[240px]" data-node-id="466:5253" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:5253;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I466:5253;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5253;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I466:5253;252:204" data-name="Routes">
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:216">
              Booking Requests
            </p>
          </button>
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:222">
              Booking Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:228">
              Waiting List
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I466:5253;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I466:5253;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I466:5253;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5253;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I466:5253;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I466:5253;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="466:5254" data-name="Workspace">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between overflow-clip px-[var(--b\/space\/40,40px)] relative shrink-0 w-full" data-node-id="466:5255" data-name="Top bar">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5256">
            The digital commons
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="466:5257">{`Laboratory A  /  Admin portal`}</p>
          <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="466:5258" data-name="Notifications">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:5260">
              3 new
            </p>
          </button>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="466:5261">
            Dr. Elena Morris
          </p>
        </div>
        <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start overflow-clip px-[var(--b\/space\/40,40px)] py-[var(--b\/space\/32,32px)] relative shrink-0 w-full" data-node-id="466:5262" data-name="Page body">
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:2197">
            ADMIN BOOKING MANAGEMENT
          </p>
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="568:2198">
            Booking Management
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:2199">
            The same sample reservations shown in the student booking and QR flows.
          </p>
          <div className="[word-break:break-word] content-stretch flex font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:2200" data-name="Booking summary">
            <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px p-[var(--b\/space\/24,24px)] relative" data-node-id="568:2201" data-name="Total bookings">
              <p className="leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:2202">
                5
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2203">
                Total bookings
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px p-[var(--b\/space\/24,24px)] relative" data-node-id="568:2204" data-name="Upcoming bookings">
              <p className="leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:2205">
                1
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2206">
                Upcoming bookings
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px p-[var(--b\/space\/24,24px)] relative" data-node-id="568:2207" data-name="Active sessions">
              <p className="leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:2208">
                1
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2209">
                Active sessions
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px p-[var(--b\/space\/24,24px)] relative" data-node-id="568:2210" data-name="Completed bookings">
              <p className="leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:2211">
                1
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2212">
                Completed bookings
              </p>
            </div>
            <div className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px p-[var(--b\/space\/24,24px)] relative" data-node-id="568:2213" data-name="Cancelled bookings">
              <p className="leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:2214">
                1
              </p>
              <p className="leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2215">
                Cancelled bookings
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 w-full" data-node-id="568:2216" data-name="Management navigation">
            <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[240px]" label="Booking Requests" />
            <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[240px]" label="PC Management" />
          </div>
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:2229">
            Sample Student · 1VE25CS075 / AI Laboratory / All times IST · New sample booking appears after confirmation.
          </p>
          <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 w-full" data-node-id="568:2230" data-name="Unified booking records">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:2231" data-name="Booking record 1">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[260px]" data-node-id="568:2232" data-name="Booking identity">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2233">
                  MEL-2026-001
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2234">
                  Sample Student
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2235">
                  1VE25CS075
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:2236" data-name="Laboratory and time">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2237">
                  AI Laboratory
                </p>
                <div className="content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2238" data-name="PC and booking date">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2239">
                    PC 01
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2240">
                    28 November 2026
                  </p>
                </div>
                <div className="content-stretch flex font-['Roboto_Mono:Light'] font-light gap-[var(--b\/space\/16,16px)] items-start leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2241" data-name="Scheduled session">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2242">
                    10:00 AM
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2243">
                    11:00 AM
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[280px]" data-node-id="568:2244" data-name="Booking status">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2245">
                  Confirmed
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2246">
                  QR available
                </p>
              </div>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[188px]" label="View Details" />
            </div>
            <div className="bg-[var(--b\/color\/background,white)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:2253" data-name="Booking record 2">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[260px]" data-node-id="568:2254" data-name="Booking identity">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2255">
                  MEL-2026-002
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2256">
                  Sample Student
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2257">
                  1VE25CS075
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:2258" data-name="Laboratory and time">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2259">
                  AI Laboratory
                </p>
                <div className="content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2260" data-name="PC and booking date">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2261">
                    PC 02
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2262">
                    29 November 2026
                  </p>
                </div>
                <div className="content-stretch flex font-['Roboto_Mono:Light'] font-light gap-[var(--b\/space\/16,16px)] items-start leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2263" data-name="Scheduled session">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2264">
                    02:00 PM
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2265">
                    03:00 PM
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[280px]" data-node-id="568:2266" data-name="Booking status">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2267">
                  Pending
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2268">
                  QR not available until confirmed
                </p>
              </div>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[188px]" label="View Details" />
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:2275" data-name="Booking record 3">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[260px]" data-node-id="568:2276" data-name="Booking identity">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2277">
                  MEL-2026-003
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2278">
                  Sample Student
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2279">
                  1VE25CS075
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:2280" data-name="Laboratory and time">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2281">
                  AI Laboratory
                </p>
                <div className="content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2282" data-name="PC and booking date">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2283">
                    PC 02
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2284">
                    27 November 2026
                  </p>
                </div>
                <div className="content-stretch flex font-['Roboto_Mono:Light'] font-light gap-[var(--b\/space\/16,16px)] items-start leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2285" data-name="Scheduled session">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2286">
                    02:00 PM
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2287">
                    03:00 PM
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[280px]" data-node-id="568:2288" data-name="Booking status">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2289">
                  Active
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2290">
                  Active session · Check-out available
                </p>
              </div>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[188px]" label="View Details" />
            </div>
            <div className="bg-[var(--b\/color\/background,white)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:2297" data-name="Booking record 4">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[260px]" data-node-id="568:2298" data-name="Booking identity">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2299">
                  MEL-2026-004
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2300">
                  Sample Student
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2301">
                  1VE25CS075
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:2302" data-name="Laboratory and time">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2303">
                  AI Laboratory
                </p>
                <div className="content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2304" data-name="PC and booking date">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2305">
                    PC 01
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2306">
                    26 November 2026
                  </p>
                </div>
                <div className="content-stretch flex font-['Roboto_Mono:Light'] font-light gap-[var(--b\/space\/16,16px)] items-start leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2307" data-name="Scheduled session">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2308">
                    09:00 AM
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2309">
                    10:00 AM
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[280px]" data-node-id="568:2310" data-name="Booking status">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2311">
                  Completed
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2312">
                  Session completed · Pass no longer valid
                </p>
              </div>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[188px]" label="View Details" />
            </div>
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/16,16px)] items-start p-[var(--b\/space\/24,24px)] relative shrink-0 w-full" data-node-id="568:2319" data-name="Booking record 5">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[260px]" data-node-id="568:2320" data-name="Booking identity">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2321">
                  MEL-2026-005
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2322">
                  Sample Student
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2323">
                  1VE25CS075
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:2324" data-name="Laboratory and time">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2325">
                  AI Laboratory
                </p>
                <div className="content-stretch flex font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/16,16px)] items-start leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:2326" data-name="PC and booking date">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2327">
                    PC 02
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2328">
                    25 November 2026
                  </p>
                </div>
                <div className="content-stretch flex font-['Roboto_Mono:Light'] font-light gap-[var(--b\/space\/16,16px)] items-start leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2329" data-name="Scheduled session">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2330">
                    11:00 AM
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:2331">
                    12:00 PM
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[280px]" data-node-id="568:2332" data-name="Booking status">
                <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:2333">
                  Cancelled
                </p>
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:2334">
                  QR invalid · Booking cancelled
                </p>
              </div>
              <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[188px]" label="View Details" />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:2363">
            Native prototype sample records. Admin detail actions update the linked student preview only; no backend is connected.
          </p>
        </div>
      </div>
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[4px] items-start left-[16px] overflow-clip top-[820px] w-[208px]" data-node-id="466:9766" data-name="Admin / Operations navigation">
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9767" data-name="Nav / PC overview">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9769">
            PC overview
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9771" data-name="Nav / Maintenance">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9773">
            Maintenance
          </p>
        </button>
        <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[40px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="466:9775" data-name="Nav / Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="466:9777">
            Sessions
          </p>
        </button>
        <a className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4944" data-name="Nav / Lab Management">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4945">
            Lab Management
          </p>
        </a>
        <button className="content-stretch flex h-[40px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4947" data-name="Nav / QR Verification">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4948">
            QR Verification
          </p>
        </button>
        <a className="content-stretch flex h-[44px] items-center overflow-clip px-[12px] relative shrink-0 w-[208px]" data-node-id="618:4977" data-name="Nav / Reports & Complaints">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="618:4978">{`Reports & Complaints`}</p>
        </a>
      </div>
    </div>
  );
}
