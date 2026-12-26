const assetPathPrefix = "https://www.figma.com/api/mcp/asset/31a858a7-9873-4b89-9309-00225c24d12e";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBUnavailableGlyph = `${assetPathPrefix}/e490fd59f73a5b39.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Monitor" | "Arrow" | "Check" | "Clock" | "Unavailable";
};

function BIcon({ className, glyph = "Monitor" }: BIconProps) {
  const isArrow = glyph === "Arrow";
  const isCheck = glyph === "Check";
  const isClock = glyph === "Clock";
  const isUnavailable = glyph === "Unavailable";
  return (
    <div className={className || "relative size-[24px]"} id={isUnavailable ? "node-70_733" : isClock ? "node-70_726" : isCheck ? "node-70_722" : isArrow ? "node-70_719" : "node-70_715"}>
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
      {isUnavailable && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:734" data-name="System B Unavailable glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBUnavailableGlyph} />
        </div>
      )}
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
          <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
        </>
      )}
    </div>
  );
}

export default function MyBookingsMeliora() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/32,32px)] items-start p-[var(--b\/space\/48,48px)] relative size-full" data-node-id="386:3336" data-name="My Bookings • MELIORA">
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3435" data-name="Student navigation">
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3436" data-name="Brand and workspace">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[240px] overflow-clip relative" data-node-id="568:3437" data-name="Brand">
            <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3438">
              MELIORA
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[240px] overflow-clip relative" data-node-id="568:3439" data-name="Student identity">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3440">
              Sample Student · 1VE25CS075
            </p>
          </div>
        </div>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3441" data-name="Student sections">
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3442" data-name="Dashboard">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3442;70:894">
              Dashboard
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3448" data-name="Book a Slot">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3448;70:894">
              Book a Slot
            </p>
          </a>
          <button className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3454" data-name="My Bookings">
            <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left underline" data-node-id="I568:3454;70:894">
              My Bookings
            </p>
          </button>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3460" data-name="QR Access">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3460;70:894">
              QR Access
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3466" data-name="Session History">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3466;70:894">
              Session History
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[120px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3472" data-name="My Reports">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3472;70:894">
              My Reports
            </p>
          </a>
          <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Waiting List" />
        </div>
        <div className="bg-[var(--b\/color\/border,#20232a)] h-px relative shrink-0 w-full" data-node-id="568:3478" data-name="Navigation rule" />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3479" data-name="Page introduction">
        <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3480">
          YOUR SPACE TO CREATE / STUDENT WORKSPACE
        </p>
        <p className="font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] tracking-[-0.5px] w-full" data-node-id="568:3481">
          My Bookings
        </p>
        <p className="font-['Manrope:Regular'] font-normal leading-[28px] relative shrink-0 text-[18px] w-full" data-node-id="568:3482">
          Manage your reservations, QR passes and laboratory sessions in one place.
        </p>
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3483" data-name="Booking summary">
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[200px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:3484" data-name="Total Bookings">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] min-w-full relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:3489">
            5
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3490">
            Total Bookings
          </p>
        </div>
        <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[200px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:3491" data-name="Upcoming Bookings">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] min-w-full relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:3496">
            1
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3497">
            Upcoming Bookings
          </p>
        </div>
        <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[200px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:3498" data-name="Active Sessions">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Clock" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] min-w-full relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:3503">
            1
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3504">
            Active Sessions
          </p>
        </div>
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[200px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:3505" data-name="Completed Bookings">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] min-w-full relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:3510">
            1
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3511">
            Completed Bookings
          </p>
        </div>
        <div className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[200px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:3512" data-name="Cancelled Bookings">
          <BIcon className="relative shrink-0 size-[24px]" glyph="Unavailable" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] min-w-full relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:3517">
            1
          </p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:3518">
            Cancelled Bookings
          </p>
        </div>
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3519" data-name="Booking tools">
        <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Book a Slot" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="My Booking QR Codes" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Session History" />
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3538" data-name="Booking navigation tabs">
        <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="All Bookings" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Upcoming" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Active" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Completed" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Cancelled" />
      </div>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3703" data-name="Search and filters">
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Search Booking ID" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Booking date" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="PC number" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Booking status" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Sort by date" />
      </div>
      <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3734">
        All Bookings
      </p>
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3735" data-name="Filter summary">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[240px] overflow-clip relative" data-node-id="568:3736" data-name="Preset explanation">
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3737">
            Use the filter panel to try preset searches and no-result states. Dates and times are in IST.
          </p>
        </div>
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Clear filters" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start relative shrink-0 w-full" data-node-id="568:3760" data-name="Bookings • newest first">
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start relative shrink-0 w-full" data-node-id="568:7684" data-name="Responsive booking row 1">
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[260px] p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:3811" data-name="Booking 2">
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3812" data-name="Booking identity">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[220px] overflow-clip relative" data-node-id="568:3813" data-name="Booking identifier">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3814">
                  MEL-2026-002
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[180px] overflow-clip relative" data-node-id="568:3815" data-name="Status area">
                <div className="bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:3816" data-name="Booking status">
                  <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3817">
                    Pending
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3818" data-name="Student and laboratory">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3819" data-name="Student name">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3820">
                  Student name
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3821">
                  Sample Student
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3822" data-name="Student ID">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3823">
                  Student ID
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3824">
                  1VE25CS075
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3825" data-name="Laboratory">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3826">
                  Laboratory
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3827">
                  AI Laboratory
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3828" data-name="Assigned PC">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3829">
                  Assigned PC
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3830">
                  PC 02
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3831" data-name="Booked session">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3832" data-name="Booking date">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3833">
                  Booking date
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3834">
                  29 November 2026
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3835" data-name="Start time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3836">
                  Start time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3837">
                  02:00 PM
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3838" data-name="End time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3839">
                  End time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3840">
                  03:00 PM
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3841">
              QR not available until confirmed
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3842" data-name="Booking actions">
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View Details" />
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View QR Code" />
              <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3855" data-name="Cancel Booking">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3855;70:894">
                  Cancel Booking
                </p>
                <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
              </button>
            </div>
          </div>
        </div>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start relative shrink-0 w-full" data-node-id="568:7685" data-name="Responsive booking row 2">
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[260px] p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:3861" data-name="Booking 1">
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3862" data-name="Booking identity">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[220px] overflow-clip relative" data-node-id="568:3863" data-name="Booking identifier">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3864">
                  MEL-2026-001
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[180px] overflow-clip relative" data-node-id="568:3865" data-name="Status area">
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:3866" data-name="Booking status">
                  <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3867">
                    Confirmed
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3868" data-name="Student and laboratory">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3869" data-name="Student name">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3870">
                  Student name
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3871">
                  Sample Student
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3872" data-name="Student ID">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3873">
                  Student ID
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3874">
                  1VE25CS075
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3875" data-name="Laboratory">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3876">
                  Laboratory
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3877">
                  AI Laboratory
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3878" data-name="Assigned PC">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3879">
                  Assigned PC
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3880">
                  PC 01
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3881" data-name="Booked session">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3882" data-name="Booking date">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3883">
                  Booking date
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3884">
                  28 November 2026
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3885" data-name="Start time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3886">
                  Start time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3887">
                  10:00 AM
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3888" data-name="End time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3889">
                  End time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3890">
                  11:00 AM
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3891">
              QR available
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3892" data-name="Booking actions">
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View Details" />
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View QR Code" />
              <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" data-node-id="568:3905" data-name="Cancel Booking">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:3905;70:894">
                  Cancel Booking
                </p>
                <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
              </button>
            </div>
          </div>
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[260px] p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:3911" data-name="Booking 3">
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3912" data-name="Booking identity">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[220px] overflow-clip relative" data-node-id="568:3913" data-name="Booking identifier">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3914">
                  MEL-2026-003
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[180px] overflow-clip relative" data-node-id="568:3915" data-name="Status area">
                <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:3916" data-name="Booking status">
                  <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3917">
                    Active
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3918" data-name="Student and laboratory">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3919" data-name="Student name">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3920">
                  Student name
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3921">
                  Sample Student
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3922" data-name="Student ID">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3923">
                  Student ID
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3924">
                  1VE25CS075
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3925" data-name="Laboratory">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3926">
                  Laboratory
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3927">
                  AI Laboratory
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3928" data-name="Assigned PC">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3929">
                  Assigned PC
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3930">
                  PC 02
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3931" data-name="Booked session">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3932" data-name="Booking date">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3933">
                  Booking date
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3934">
                  27 November 2026
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3935" data-name="Start time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3936">
                  Start time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3937">
                  02:00 PM
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3938" data-name="End time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3939">
                  End time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3940">
                  03:00 PM
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3941">
              Active session · Check-out available
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3942" data-name="Booking actions">
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View Details" />
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View QR Code" />
            </div>
          </div>
        </div>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start relative shrink-0 w-full" data-node-id="568:7686" data-name="Responsive booking row 3">
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[260px] p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:3961" data-name="Booking 4">
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3962" data-name="Booking identity">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[220px] overflow-clip relative" data-node-id="568:3963" data-name="Booking identifier">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3964">
                  MEL-2026-004
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[180px] overflow-clip relative" data-node-id="568:3965" data-name="Status area">
                <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:3966" data-name="Booking status">
                  <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3967">
                    Completed
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3968" data-name="Student and laboratory">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3969" data-name="Student name">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3970">
                  Student name
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3971">
                  Sample Student
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3972" data-name="Student ID">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3973">
                  Student ID
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3974">
                  1VE25CS075
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3975" data-name="Laboratory">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3976">
                  Laboratory
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3977">
                  AI Laboratory
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3978" data-name="Assigned PC">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3979">
                  Assigned PC
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3980">
                  PC 01
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:3981" data-name="Booked session">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3982" data-name="Booking date">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3983">
                  Booking date
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3984">
                  26 November 2026
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3985" data-name="Start time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3986">
                  Start time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3987">
                  09:00 AM
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:3988" data-name="End time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:3989">
                  End time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:3990">
                  10:00 AM
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:3991">
              Session completed · Pass no longer valid
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:3992" data-name="Booking actions">
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View Details" />
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View QR Code" />
            </div>
          </div>
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[260px] p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4011" data-name="Booking 5">
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:4012" data-name="Booking identity">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[220px] overflow-clip relative" data-node-id="568:4013" data-name="Booking identifier">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4014">
                  MEL-2026-005
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[180px] overflow-clip relative" data-node-id="568:4015" data-name="Status area">
                <div className="bg-[var(--b\/palette\/pale-coral,#f1b9b5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start overflow-clip p-[var(--b\/space\/12,12px)] relative shrink-0 w-full" data-node-id="568:4016" data-name="Booking status">
                  <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4017">
                    Cancelled
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4018" data-name="Student and laboratory">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4019" data-name="Student name">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4020">
                  Student name
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4021">
                  Sample Student
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4022" data-name="Student ID">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4023">
                  Student ID
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4024">
                  1VE25CS075
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4025" data-name="Laboratory">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4026">
                  Laboratory
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4027">
                  AI Laboratory
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4028" data-name="Assigned PC">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4029">
                  Assigned PC
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4030">
                  PC 02
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4031" data-name="Booked session">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4032" data-name="Booking date">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4033">
                  Booking date
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4034">
                  25 November 2026
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4035" data-name="Start time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4036">
                  Start time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4037">
                  11:00 AM
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/8,8px)] items-start min-w-[210px] overflow-clip relative" data-node-id="568:4038" data-name="End time">
                <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4039">
                  End time
                </p>
                <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:4040">
                  12:00 PM
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4041">
              QR invalid · Booking cancelled
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:4042" data-name="Booking actions">
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View Details" />
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-[180px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View QR Code" />
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4375">
        Prototype preview · sample bookings only. Illustrative QR passes are not authentication tokens.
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