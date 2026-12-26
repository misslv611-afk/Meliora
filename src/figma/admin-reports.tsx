const assetPathPrefix = "https://www.figma.com/api/mcp/asset/5a656188-7068-466f-b102-14c1044d5f4f";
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

export default function AdminReportsComplaints() {
  return (
    <div className="bg-[var(--b\/palette\/pure-white,white)] relative size-full" data-node-id="542:2797" data-name="Admin / Reports & Complaints">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] h-[1300px] items-start left-0 pb-[var(--b\/space\/32,32px)] pt-[var(--b\/space\/40,40px)] px-[var(--b\/space\/16,16px)] top-0 w-[240px]" data-node-id="542:4208" data-name="Admin sidebar">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4208;252:201" data-name="Brand">
          <p className="font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] tracking-[0.5px]" data-node-id="I542:4208;252:202">
            MELIORA
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I542:4208;252:203">
            ADMIN WORKSPACE
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="I542:4208;252:204" data-name="Routes">
          <button className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:205" data-name="Nav / Dashboard Overview">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:210">
              Dashboard Overview
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:211" data-name="Nav / Booking Requests">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:216">
              Booking Requests
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:217" data-name="Nav / Approved Bookings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:222">
              Approved Bookings
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:223" data-name="Nav / Waiting List">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:228">
              Waiting List
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:229" data-name="Nav / PC Management">
            <BIcon className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:234">
              PC Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:235" data-name="Nav / Student Management">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Help" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:240">
              Student Management
            </p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:241" data-name="Nav / Reports & Analytics">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:246">{`Reports & Analytics`}</p>
          </button>
          <button className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:247" data-name="Nav / Settings">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:252">
              Settings
            </p>
          </button>
          <a className="content-stretch flex gap-[var(--b\/space\/12,12px)] h-[48px] items-center overflow-clip pl-[var(--b\/space\/12,12px)] pr-[var(--b\/space\/8,8px)] relative rounded-[var(--b\/radius\/8,8px)] shrink-0 w-[208px]" data-node-id="I542:4208;252:253" data-name="Nav / Logout">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="I542:4208;252:258">
              Logout
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip pl-[var(--b\/space\/12,12px)] relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4208;252:259" data-name="Lab status">
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I542:4208;252:260">
            LABORATORY A
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px]" data-node-id="I542:4208;252:261">
            Systems running smoothly
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px]" data-node-id="I542:4208;252:262">
            2 workstations · Campus north
          </p>
        </div>
      </div>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex gap-[var(--b\/space\/12,12px)] h-[80px] items-center justify-between left-[240px] overflow-clip px-[var(--b\/space\/40,40px)] top-0 w-[1680px]" data-node-id="542:4268" data-name="Top bar">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="542:4269">
          The digital commons
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-pre" data-node-id="542:4270">{`Laboratory A  /  Admin portal`}</p>
        <button className="content-stretch cursor-pointer flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="542:4271" data-name="Notifications">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="542:4273">
            3 new
          </p>
        </button>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="542:4274">
          Dr. Elena Morris
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[280px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[116px] tracking-[0.5px] w-[1400px]" data-node-id="542:4275">
        STUDENT SUPPORT / ADMIN WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[280px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[152px] tracking-[-0.5px] w-[1500px]" data-node-id="542:4276">{`Reports & Complaints`}</p>
      <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[280px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[232px] w-[1500px]" data-node-id="542:4277">
        Review student concerns, respond with clarity and keep the lab moving.
      </p>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[280px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[286px] w-[380px]" data-node-id="542:4278">
        <p className="leading-[20px]">← Admin Dashboard</p>
      </a>
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[16px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[980px] w-[208px]" label="Reports & Complaints" />
      <div className="absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[280px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[336px] w-[388px]" data-node-id="542:4285" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:4285;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4285;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:4285;252:270">
          5
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4285;252:271">
          Total Reports
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[684px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[336px] w-[388px]" data-node-id="542:4294" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:4294;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4294;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:4294;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4294;252:271">
          Pending Reports
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[1088px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[336px] w-[388px]" data-node-id="542:4303" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:4303;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4303;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:4303;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4303;252:271">
          In Progress
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[1492px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[336px] w-[388px]" data-node-id="542:4312" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:4312;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4312;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:4312;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:4312;252:271">
          Resolved Reports
        </p>
      </div>
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[280px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[526px] w-[568px]" label="Search reports or students" />
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[872px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[526px] w-[264px]" label="Category" />
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1160px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[526px] w-[240px]" label="Priority" />
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1424px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[526px] w-[256px]" label="Status" />
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1720px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[554px] w-[160px]" data-node-id="542:4438">
        <p className="leading-[20px]">Clear filters</p>
      </button>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[280px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[600px] tracking-[0.5px] w-[568px]" data-node-id="542:4440">
        Search report ID, student name or student ID
      </p>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[872px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[600px] tracking-[0.5px] w-[264px]" data-node-id="542:4441">
        All categories
      </p>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1160px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[600px] tracking-[0.5px] w-[240px]" data-node-id="542:4442">
        All priorities
      </p>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1424px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[600px] tracking-[0.5px] w-[400px]" data-node-id="542:4443">
        All statuses
      </p>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] font-['Roboto_Mono:Light'] font-light h-[48px] leading-[18px] left-[280px] overflow-clip text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[650px] tracking-[0.5px] w-[1600px]" data-node-id="542:4444" data-name="Complaint table headings">
        <p className="absolute left-[12px] top-[16px] w-[148px]" data-node-id="542:4445">
          REPORT ID
        </p>
        <p className="absolute left-[184px] top-[16px] w-[184px]" data-node-id="542:4446">
          STUDENT
        </p>
        <p className="absolute left-[392px] top-[16px] w-[276px]" data-node-id="542:4447">
          COMPLAINT
        </p>
        <p className="absolute left-[692px] top-[16px] w-[226px]" data-node-id="542:4448">
          CATEGORY
        </p>
        <p className="absolute left-[942px] top-[16px] w-[88px]" data-node-id="542:4449">
          PRIORITY
        </p>
        <p className="absolute left-[1054px] top-[16px] w-[144px]" data-node-id="542:4450">
          SUBMITTED
        </p>
        <p className="absolute left-[1222px] top-[16px] w-[166px]" data-node-id="542:4451">
          STATUS
        </p>
        <p className="absolute left-[1412px] top-[16px] w-[176px]" data-node-id="542:4452">
          ACTION
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[var(--b\/radius\/0,0px)] items-start left-[280px] overflow-clip top-[698px] w-[1600px]" data-node-id="542:4453" data-name="Complaint records">
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1600px]" data-node-id="542:4454" data-name="RPT-261123-049">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[148px]" data-node-id="542:4455">
            RPT-261123-049
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[184px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[184px]" data-node-id="542:4456">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[184px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[0.5px] w-[184px]" data-node-id="542:4457">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[392px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[276px]" data-node-id="542:4458">
            PC 01 keyboard not responding
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[692px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[226px]" data-node-id="542:4459">
            Hardware issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[942px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[88px]" data-node-id="542:4460">
            High
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1054px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[144px]" data-node-id="542:4461">
            23 Nov 2026
          </p>
          <div className="absolute bg-[var(--statuscolor,#f2c8d5)] h-[32px] left-[1222px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[166px]" data-node-id="542:4462" data-name="Pending">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[142px]" data-node-id="542:4463">
              Pending
            </p>
          </div>
          <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1412px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[30px] w-[176px]" data-node-id="542:4464">
            <p className="leading-[20px]">View Details ↗</p>
          </a>
        </div>
        <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[104px] overflow-clip relative shrink-0 w-[1600px]" data-node-id="542:4466" data-name="RPT-261122-048">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[148px]" data-node-id="542:4467">
            RPT-261122-048
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[184px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[184px]" data-node-id="542:4468">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[184px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[0.5px] w-[184px]" data-node-id="542:4469">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[392px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[276px]" data-node-id="542:4470">
            AI tool will not launch
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[692px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[226px]" data-node-id="542:4471">
            Software / AI tool issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[942px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[88px]" data-node-id="542:4472">
            Medium
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1054px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[144px]" data-node-id="542:4473">
            22 Nov 2026
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[1222px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[166px]" data-node-id="542:4474" data-name="Under Review">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[142px]" data-node-id="542:4475">
              Under Review
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1412px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[176px]" data-node-id="542:4476">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1600px]" data-node-id="542:4493" data-name="RPT-261121-047">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[148px]" data-node-id="542:4494">
            RPT-261121-047
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[184px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[184px]" data-node-id="542:4495">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[184px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[0.5px] w-[184px]" data-node-id="542:4496">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[392px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[276px]" data-node-id="542:4497">
            Booking QR not recognized
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[692px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[226px]" data-node-id="542:4498">
            QR scanning issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[942px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[88px]" data-node-id="542:4499">
            High
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1054px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[144px]" data-node-id="542:4500">
            21 Nov 2026
          </p>
          <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[32px] left-[1222px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[166px]" data-node-id="542:4501" data-name="In Progress">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[142px]" data-node-id="542:4502">
              In Progress
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1412px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[176px]" data-node-id="542:4503">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[104px] overflow-clip relative shrink-0 w-[1600px]" data-node-id="542:4520" data-name="RPT-261120-046">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[148px]" data-node-id="542:4521">
            RPT-261120-046
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[184px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[184px]" data-node-id="542:4522">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[184px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[0.5px] w-[184px]" data-node-id="542:4523">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[392px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[276px]" data-node-id="542:4524">
            Booking time shown incorrectly
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[692px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[226px]" data-node-id="542:4525">
            Booking issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[942px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[88px]" data-node-id="542:4526">
            Low
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1054px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[144px]" data-node-id="542:4527">
            20 Nov 2026
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[1222px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[166px]" data-node-id="542:4528" data-name="Resolved">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[142px]" data-node-id="542:4529">
              Resolved
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1412px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[176px]" data-node-id="542:4530">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1600px]" data-node-id="542:4547" data-name="RPT-261119-045">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[148px]" data-node-id="542:4548">
            RPT-261119-045
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[184px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[184px]" data-node-id="542:4549">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[184px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[0.5px] w-[184px]" data-node-id="542:4550">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[392px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[276px]" data-node-id="542:4551">
            Request for extended lab hours
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[692px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[226px]" data-node-id="542:4552">
            Lab facilities
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[942px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[88px]" data-node-id="542:4553">
            Low
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1054px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[144px]" data-node-id="542:4554">
            19 Nov 2026
          </p>
          <div className="absolute bg-[var(--b\/palette\/pale-coral,#f1b9b5)] h-[32px] left-[1222px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[166px]" data-node-id="542:4555" data-name="Rejected">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[142px]" data-node-id="542:4556">
              Rejected
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1412px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[176px]" data-node-id="542:4557">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[280px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1250px] tracking-[0.5px] w-[1600px]" data-node-id="542:4575">
        Prototype data · use the first report to explore the full update-and-response flow.
      </p>
    </div>
  );
}
