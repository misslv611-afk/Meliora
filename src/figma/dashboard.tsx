const assetPathPrefix = "https://www.figma.com/api/mcp/asset/0a313e52-8151-4980-8ce0-191d95443307";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBChevronGlyph = `${assetPathPrefix}/dfb474d829a50c87.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgGlassWorkstationHomepageArtwork = `${assetPathPrefix}/32780487c5d601b2.png`;
const imgStudentDetailsIcon = `${assetPathPrefix}/ef617e82bbe6d766.svg`;
const imgSystemBCheckGlyph1 = `${assetPathPrefix}/ba2cf6d270ab89de.svg`;
const imgSystemBArrowGlyph2 = `${assetPathPrefix}/9e7d0120545b3708.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Monitor" | "Arrow" | "Check" | "Clock" | "Chevron";
};

function BIcon({ className, glyph = "Monitor" }: BIconProps) {
  const isArrow = glyph === "Arrow";
  const isCheck = glyph === "Check";
  const isChevron = glyph === "Chevron";
  const isClock = glyph === "Clock";
  return (
    <div className={className || "relative size-[24px]"} id={isChevron ? "node-70_737" : isClock ? "node-70_726" : isCheck ? "node-70_722" : isArrow ? "node-70_719" : "node-70_715"}>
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
      {isChevron && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:738" data-name="System B Chevron glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBChevronGlyph} />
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

export default function MelioraDesktopDashboard() {
  return (
    <div className="bg-[#faf9f7] content-stretch flex flex-col items-start relative size-full" data-node-id="386:927" data-name="MELIORA · Desktop dashboard">
      <div className="h-[88px] relative shrink-0 w-full" data-node-id="386:928" data-name="Navigation">
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[40px] left-[72px] text-[32px] text-[color:var(--a\/color\/action,#750a1a)] top-[23px] tracking-[0.5px] w-[180px]" data-node-id="386:929">
          MELIORA
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[87px] w-[1296px]" data-node-id="386:930" data-name="Navigation rule" />
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['SirinStencil:Regular'] h-[44px] justify-center leading-[0] left-[300px] not-italic text-[20px] text-[color:var(--a\/color\/action,#750a1a)] text-left top-[44px] w-[120px]" data-node-id="386:931">
          <p className="leading-[1.45]">Overview</p>
        </button>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Sunshiney:Regular'] h-[44px] justify-center leading-[0] left-[436px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[104px]" data-node-id="386:932">
          <p className="leading-[1.45]">Book a PC</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['ZCOOL_KuaiLe:Regular'] h-[44px] justify-center leading-[0] left-[556px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[140px]" data-node-id="386:933">
          <p className="leading-[1.45]">My Bookings</p>
        </a>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Supermercado:Regular'] h-[44px] justify-center leading-[0] left-[864px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] text-left top-[44px] w-[170px]" data-node-id="386:934">
          <p className="leading-[1.45]">PC Availability</p>
        </button>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Spirax:Regular'] h-[44px] justify-center leading-[0] left-[1050px] not-italic text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[174px]" data-node-id="386:935">
          <p className="leading-[1.45]">{`Help & Support`}</p>
        </button>
        <div className="absolute bg-[var(--a\/color\/maintenance,#750a1a)] h-[2px] left-[300px] top-[63px] w-[72px]" data-node-id="386:936" data-name="Current page indicator" />
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Vast_Shadow:Regular'] h-[44px] justify-center leading-[0] left-[1240px] not-italic text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[96px]" data-node-id="386:937">
          <p className="leading-[1.45]">Profile</p>
        </button>
        <div className="absolute left-[1344px] size-[24px] top-[32px]" data-node-id="386:938" data-name="Student details icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStudentDetailsIcon} />
        </div>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['ZCOOL_KuaiLe:Regular'] h-[44px] justify-center leading-[0] left-[712px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[136px]" data-node-id="688:5120">
          <p className="leading-[1.45]">Waiting List</p>
        </a>
      </div>
      <div className="h-[580px] relative shrink-0 w-full" data-node-id="386:941" data-name="Welcome">
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Langar:Regular'] font-normal h-[44px] justify-center leading-[0] left-[72px] text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] top-[44.5px] w-[220px]" data-node-id="386:942" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}>
          <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.45] underline">← Back to homepage</p>
        </a>
        <p className="[word-break:break-word] absolute font-['Jacques_Francois_Shadow:Regular'] leading-[1.45] left-[1190px] not-italic text-[16px] text-[color:var(--a\/color\/accent,#975070)] top-[30px] w-[200px]" data-node-id="386:943">
          FRI, 27 NOV 2026
        </p>
        <div className="[word-break:break-word] absolute font-['Gurajada:Regular'] leading-[0] left-[72px] not-italic text-[64px] text-[color:var(--b\/color\/action,#20232a)] top-[92px] w-[690px]" data-node-id="386:944">
          <p className="leading-none mb-0">Your space. Your time.</p>
          <p className="leading-none">Your workstation.</p>
        </div>
        <p className="[word-break:break-word] absolute font-['Trade_Winds:Regular'] leading-[1.45] left-[72px] not-italic text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] top-[266px] w-[560px]" data-node-id="386:945">
          Welcome to MELIORA. Discover available computers, reserve your workspace and make every minute productive.
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[72px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[358px] w-[256px]" label="Reserve a Workstation" />
        <button className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[344px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[358px] w-[244px]" data-node-id="386:947" data-name="Explore Available PCs">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I386:947;70:894">
            Explore Available PCs
          </p>
          <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
        </button>
        <div className="absolute h-[398px] left-[824px] top-[78px] w-[544px]" data-node-id="386:948" data-name="Glass workstation · homepage artwork">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
        </div>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[481px] w-[1296px]" data-node-id="386:949" data-name="Student details divider" />
        <p className="[word-break:break-word] absolute font-['Squada_One:Regular'] leading-[1.45] left-[72px] not-italic text-[20px] text-[color:var(--a\/palette\/muted-mauve,#975070)] top-[498px] w-[1296px]" data-node-id="386:950">
          Sample Student
        </p>
        <p className="[word-break:break-word] absolute font-['Konkhmer_Sleokchher:Regular'] leading-[1.45] left-[72px] not-italic text-[12px] text-[color:var(--a\/color\/inuse,#975070)] top-[530px] w-[1296px]" data-node-id="386:951">
          AI Laboratory / Student workspace
        </p>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Spirax:Regular'] h-[44px] justify-center leading-[0] left-[1258px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[510.5px] w-[140px]" data-node-id="386:952">
          <p className="leading-[1.45]">Edit details ↗</p>
        </button>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[554px] tracking-[0.5px] w-[1296px]" data-node-id="386:953">
          1VE25CS075
        </p>
      </div>
      <div className="h-[300px] relative shrink-0 w-full" data-node-id="386:954" data-name="At a glance">
        <button className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] block cursor-pointer h-[156px] left-[72px] rounded-[var(--b\/radius\/8,8px)] top-[16px] w-[312px]" data-node-id="386:955" data-name="Active Booking">
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[18px] w-[246px]" data-node-id="386:956">
            Latest session
          </p>
          <BIcon className="absolute left-[268px] size-[24px] top-[16px]" glyph="Check" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-none left-[20px] not-italic text-[44px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[50px] w-[282px]" data-node-id="386:958">
            PC 02
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[118px] w-[282px]" data-node-id="386:959">
            Active
          </p>
        </button>
        <a className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] block cursor-pointer h-[156px] left-[400px] rounded-[var(--b\/radius\/8,8px)] top-[16px] w-[312px]" data-node-id="386:960" data-name="Upcoming Sessions">
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[18px] w-[246px]" data-node-id="386:961">
            Upcoming Sessions
          </p>
          <BIcon className="absolute left-[268px] size-[24px] top-[16px]" glyph="Clock" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-none left-[20px] not-italic text-[44px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[50px] w-[282px]" data-node-id="386:963">
            1
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[118px] w-[282px]" data-node-id="386:964">
            Your next two reservations
          </p>
        </a>
        <button className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] block cursor-pointer h-[156px] left-[728px] rounded-[var(--b\/radius\/8,8px)] top-[16px] w-[312px]" data-node-id="386:965" data-name="Available Computers">
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[18px] w-[246px]" data-node-id="386:966">
            Available Computers
          </p>
          <BIcon className="absolute left-[268px] size-[24px] top-[16px]" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-none left-[20px] not-italic text-[44px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[50px] w-[282px]" data-node-id="386:968">
            01
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[118px] w-[282px]" data-node-id="386:969">
            PCs available to book
          </p>
        </button>
        <a className="absolute bg-[#ededef] block cursor-pointer h-[156px] left-[1056px] rounded-[var(--b\/radius\/8,8px)] top-[16px] w-[312px]" data-node-id="386:970" data-name="Total Hours">
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[18px] w-[246px]" data-node-id="386:971">
            Completed Sessions
          </p>
          <BIcon className="absolute left-[268px] size-[24px] top-[16px]" glyph="Clock" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-none left-[20px] not-italic text-[44px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[50px] w-[282px]" data-node-id="386:973">
            1
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[20px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[118px] w-[282px]" data-node-id="386:974">
            View session history →
          </p>
        </a>
        <div className="absolute content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start left-[72px] overflow-clip top-[184px] w-[312px]" data-node-id="408:1273" data-name="Active session · Report a PC Issue">
          <button className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[312px]" data-node-id="408:1274" data-name="Report a PC Issue · Dashboard">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I408:1274;70:884">
              Report a PC Issue
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I408:1274;70:885" data-name="B/Icon">
              <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I408:1274;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
              </div>
            </div>
          </button>
          <div className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[0] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[312px]" data-node-id="408:1279">
            <p className="leading-[18px] mb-0">Experiencing a PC problem?</p>
            <p className="leading-[18px]">Let us know.</p>
          </div>
        </div>
        <button className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[400px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[184px] w-[312px]" data-node-id="466:10876" data-name="End Session · Demo">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I466:10876;70:894">
            Manage lab session
          </p>
          <BIcon className="relative shrink-0 size-[24px]" glyph="Arrow" />
        </button>
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light h-[40px] leading-[18px] left-[400px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[248px] tracking-[0.5px] w-[312px]" data-node-id="466:10882">
          View the active booking pass and check-out preview.
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[728px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[184px] w-[312px]" label="Submit a Report" />
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[728px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[248px] tracking-[0.5px] w-[312px]" data-node-id="542:5229">
          Report a problem or share a concern.
        </p>
        <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1056px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[184px] w-[312px]" label="My Reports" />
        <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[1056px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[248px] tracking-[0.5px] w-[312px]" data-node-id="542:5236">
          Track responses and resolution.
        </p>
      </div>
      <div className="bg-[var(--b\/color\/surface,#f4f5f7)] h-[1400px] relative shrink-0 w-full" data-node-id="386:975" data-name="Quick booking">
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[72px] not-italic text-[10px] text-[color:var(--b\/color\/text,#20232a)] top-[29px] w-[1296px]" data-node-id="386:976">
          01 / MAKE ROOM FOR WHAT’S NEXT
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[72px] not-italic text-[52px] text-[color:var(--b\/color\/text,#20232a)] top-[62px] w-[1296px]" data-node-id="386:977">
          Find your next workstation.
        </p>
        <p className="[word-break:break-word] absolute font-['Spirax:Regular'] leading-[1.45] left-[72px] not-italic text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] top-[129px] w-[1296px]" data-node-id="386:978">
          Add your student and project details. Pick a time. Make it yours.
        </p>
        <button className="absolute block cursor-pointer h-[124px] left-[72px] top-[185px] w-[416px]" data-node-id="386:979" data-name="Select date">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[280px]" data-node-id="I386:979;70:937">
            Select date
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[56px] left-0 rounded-[8px] top-[28px] w-[280px]" data-node-id="I386:979;70:938" data-name="Dropdown surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="I386:979;70:939">
            30 Nov 2026
          </p>
          <BIcon className="absolute left-[244px] size-[24px] top-[44px]" glyph="Chevron" />
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[94px] tracking-[0.5px] w-[280px]" data-node-id="I386:979;70:943">
            Session date · IST
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124px] left-[512px] top-[185px] w-[416px]" data-node-id="386:980" data-name="Select start time">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[280px]" data-node-id="I386:980;70:937">
            Select start time
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[56px] left-0 rounded-[8px] top-[28px] w-[280px]" data-node-id="I386:980;70:938" data-name="Dropdown surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="I386:980;70:939">
            13:00
          </p>
          <BIcon className="absolute left-[244px] size-[24px] top-[44px]" glyph="Chevron" />
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[94px] tracking-[0.5px] w-[280px]" data-node-id="I386:980;70:943">
            Lab hours 08:00–20:00
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124px] left-[952px] top-[185px] w-[416px]" data-node-id="386:981" data-name="Select duration">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[280px]" data-node-id="I386:981;70:937">
            Select duration
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[56px] left-0 rounded-[8px] top-[28px] w-[280px]" data-node-id="I386:981;70:938" data-name="Dropdown surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="I386:981;70:939">
            1 hour
          </p>
          <BIcon className="absolute left-[244px] size-[24px] top-[44px]" glyph="Chevron" />
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[94px] tracking-[0.5px] w-[280px]" data-node-id="I386:981;70:943">
            13:00–14:00 IST
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124px] left-[72px] top-[321px] w-[416px]" data-node-id="386:982" data-name="Select preferred PC">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[280px]" data-node-id="I386:982;70:937">
            Select preferred PC
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[56px] left-0 rounded-[8px] top-[28px] w-[280px]" data-node-id="I386:982;70:938" data-name="Dropdown surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="I386:982;70:939">
            PC-02
          </p>
          <BIcon className="absolute left-[244px] size-[24px] top-[44px]" glyph="Chevron" />
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[94px] tracking-[0.5px] w-[280px]" data-node-id="I386:982;70:943">
            Choose an Available workstation
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124px] left-[512px] top-[321px] w-[416px]" data-node-id="386:983" data-name="Individual / Group">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[280px]" data-node-id="I386:983;70:937">
            Individual / Group
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[56px] left-0 rounded-[8px] top-[28px] w-[280px]" data-node-id="I386:983;70:938" data-name="Dropdown surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="I386:983;70:939">
            Individual
          </p>
          <BIcon className="absolute left-[244px] size-[24px] top-[44px]" glyph="Chevron" />
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[94px] tracking-[0.5px] w-[280px]" data-node-id="I386:983;70:943">
            Individual or group · up to 4
          </p>
        </button>
        <p className="[word-break:break-word] absolute font-['IM_FELL_DW_Pica_SC:Regular'] leading-[1.45] left-[72px] not-italic text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[777px] w-[1296px]" data-node-id="386:984">
          WORKSTATION AVAILABILITY
        </p>
        <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border-[1.5px] border-[var(--b\/color\/heading,#20232a)] border-solid cursor-pointer h-[368.727px] left-[72px] rounded-[var(--b\/radius\/12,11.345px)] top-[819px] w-[416px]" data-node-id="386:985" data-name="Reserve PC-01">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[45.382px] left-[21.19px] text-[37.818px] text-[color:var(--b\/color\/heading,#20232a)] text-left top-[19.3px] tracking-[-0.4727px] w-[170.182px]" data-node-id="I386:985;70:1168">
            PC-01
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[21.19px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[81.7px] w-[370.618px]" data-node-id="I386:985;70:1169">
            Lab A / Intel i7 · 16 GB · 512 GB SSD
          </p>
          <div className="absolute bg-[var(--b\/color\/available,#c5e2f5)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid content-stretch flex gap-[7.564px] h-[34.036px] items-center left-[202.72px] px-[11.345px] rounded-[var(--b\/radius\/999,944.509px)] top-[24.97px] w-[189.091px]" data-node-id="I386:985;70:1170" data-name="B/Status">
            <div className="relative shrink-0 size-[22.691px]" data-node-id="I386:985;70:1170;70:1050" data-name="B/Icon">
              <div className="absolute left-[1.89px] size-[18.909px] top-[1.89px]" data-node-id="I386:985;70:1170;70:1050;70:723" data-name="System B Check glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBCheckGlyph1} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[18.909px] min-w-px relative text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="I386:985;70:1170;70:1054">
              Available
            </p>
          </div>
          <div className="absolute h-[128.582px] left-[21.19px] top-[123.3px] w-[370.618px]" data-node-id="I386:985;70:1176" data-name="System B workstation image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
          </div>
          <div className="absolute bg-[var(--a\/color\/inuse,#975070)] content-stretch flex gap-[11.345px] h-[52.945px] items-center left-[21.19px] px-[22.691px] rounded-[var(--b\/radius\/2,1.891px)] top-[287.81px] w-[242.036px]" data-node-id="I386:985;70:1177" data-name="B/Button">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[18.909px] min-w-px relative text-[13.236px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:985;70:1177;70:884">
              Select workstation
            </p>
            <div className="relative shrink-0 size-[22.691px]" data-node-id="I386:985;70:1177;70:885" data-name="B/Icon">
              <div className="absolute left-[1.89px] size-[18.909px] top-[1.89px]" data-node-id="I386:985;70:1177;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph2} />
              </div>
            </div>
          </div>
        </button>
        <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border-[length:var(--b\/border\/1,0.945px)] border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[368.727px] left-[512px] rounded-[var(--b\/radius\/12,11.345px)] top-[819px] w-[416px]" data-node-id="386:986" data-name="Reserve PC-02">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[45.382px] left-[21.75px] text-[37.818px] text-[color:var(--b\/color\/heading,#20232a)] text-left top-[19.85px] tracking-[-0.4727px] w-[170.182px]" data-node-id="I386:986;70:1168">
            PC-02
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[21.75px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[82.25px] w-[370.618px]" data-node-id="I386:986;70:1169">
            Lab A / Intel i7 · 16 GB · 512 GB SSD
          </p>
          <div className="absolute bg-[var(--b\/color\/available,#c5e2f5)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid content-stretch flex gap-[7.564px] h-[34.036px] items-center left-[203.27px] px-[11.345px] rounded-[var(--b\/radius\/999,944.509px)] top-[25.53px] w-[189.091px]" data-node-id="I386:986;70:1170" data-name="B/Status">
            <div className="relative shrink-0 size-[22.691px]" data-node-id="I386:986;70:1170;70:1050" data-name="B/Icon">
              <div className="absolute left-[1.89px] size-[18.909px] top-[1.89px]" data-node-id="I386:986;70:1170;70:1050;70:723" data-name="System B Check glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBCheckGlyph1} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[18.909px] min-w-px relative text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="I386:986;70:1170;70:1054">
              In use
            </p>
          </div>
          <div className="absolute h-[128.582px] left-[21.75px] top-[123.85px] w-[370.618px]" data-node-id="I386:986;70:1176" data-name="System B workstation image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
          </div>
          <div className="absolute bg-[var(--a\/color\/accent,#975070)] content-stretch flex gap-[11.345px] h-[52.945px] items-center left-[21.75px] px-[22.691px] rounded-[var(--b\/radius\/2,1.891px)] top-[288.36px] w-[242.036px]" data-node-id="I386:986;70:1177" data-name="B/Button">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[18.909px] min-w-px relative text-[13.236px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:986;70:1177;70:884">
              Select workstation
            </p>
            <div className="relative shrink-0 size-[22.691px]" data-node-id="I386:986;70:1177;70:885" data-name="B/Icon">
              <div className="absolute left-[1.89px] size-[18.909px] top-[1.89px]" data-node-id="I386:986;70:1177;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph2} />
              </div>
            </div>
          </div>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[1207px] w-[1296px]" data-node-id="386:987" data-name="Reservation summary divider" />
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[72px] text-[15px] text-[color:var(--b\/color\/text,#20232a)] top-[1227px] w-[996px]" data-node-id="386:988">
          30 Nov 2026 / 13:00–14:00 IST / 1 hour
        </p>
        <a className="absolute bg-[var(--a\/color\/inuse,#975070)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1092px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[1226px] w-[276px]" data-node-id="386:989" data-name="B/Button">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:989;70:884">
            Review Reservation
          </p>
          <div className="relative shrink-0 size-[24px]" data-node-id="I386:989;70:885" data-name="B/Icon">
            <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I386:989;70:885;70:720" data-name="System B Arrow glyph">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
            </div>
          </div>
        </a>
        <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[952px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[819px] w-[416px]" label="Choose a PC" />
        <button className="absolute block cursor-pointer h-[124.8px] left-[952px] top-[321px] w-[416px]" data-node-id="386:991" data-name="Due date">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[18.909px] left-0 text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[416px]" data-node-id="I386:991;70:911">
            Due date
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid h-[52.945px] left-0 rounded-[var(--b\/radius\/8,7.564px)] top-[26.47px] w-[416px]" data-node-id="I386:991;70:912" data-name="Input surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[15.13px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[41.6px] w-[385.745px]" data-node-id="I386:991;70:913">
            18 Dec 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[17.018px] left-0 text-[11.345px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[93.6px] tracking-[0.4727px] w-[416px]" data-node-id="I386:991;70:914">
            Project submission deadline
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124.8px] left-[72px] top-[457px] w-[416px]" data-node-id="386:992" data-name="Name">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[18.909px] left-0 text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[416px]" data-node-id="I386:992;70:911">
            Name
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid h-[52.945px] left-0 rounded-[var(--b\/radius\/8,7.564px)] top-[26.47px] w-[416px]" data-node-id="I386:992;70:912" data-name="Input surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[15.13px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[41.6px] w-[385.745px]" data-node-id="I386:992;70:913">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[17.018px] left-0 text-[11.345px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[93.6px] tracking-[0.4727px] w-[416px]" data-node-id="I386:992;70:914">
            Student name
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124.8px] left-[512px] top-[457px] w-[416px]" data-node-id="386:993" data-name="USN">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[18.909px] left-0 text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[416px]" data-node-id="I386:993;70:911">
            USN
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid h-[52.945px] left-0 rounded-[var(--b\/radius\/8,7.564px)] top-[26.47px] w-[416px]" data-node-id="I386:993;70:912" data-name="Input surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[15.13px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[41.6px] w-[385.745px]" data-node-id="I386:993;70:913">
            1VE25CS075
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[17.018px] left-0 text-[11.345px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[93.6px] tracking-[0.4727px] w-[416px]" data-node-id="I386:993;70:914">
            Example: 1VE25CS075
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[124.8px] left-[952px] top-[457px] w-[416px]" data-node-id="386:994" data-name="Project title">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[18.909px] left-0 text-[13.236px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[416px]" data-node-id="I386:994;70:911">
            Project title
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border-[0.945px] border-[var(--b\/color\/border,#20232a)] border-solid h-[52.945px] left-0 rounded-[var(--b\/radius\/8,7.564px)] top-[26.47px] w-[416px]" data-node-id="I386:994;70:912" data-name="Input surface" />
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[22.691px] left-[15.13px] text-[15.127px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[41.6px] w-[385.745px]" data-node-id="I386:994;70:913">
            StudyMate
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[17.018px] left-0 text-[11.345px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[93.6px] tracking-[0.4727px] w-[416px]" data-node-id="I386:994;70:914">
            Name of your project
          </p>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start left-[72px] overflow-clip top-[593px] w-[1296px]" data-node-id="386:995" data-name="Description">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="386:996">
            Description
          </p>
          <button className="bg-[var(--b\/color\/surface,#f4f5f7)] border-[length:var(--b\/border\/1,1px)] border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-col h-[120px] items-start overflow-clip p-[var(--b\/space\/16,16px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="386:997" data-name="Project description field">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left w-full" data-node-id="386:998">
              A personal learning assistant powered by language models.
            </p>
          </button>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] items-start leading-[20px] left-[72px] overflow-clip text-[14px] top-[1264px] w-[1296px]" data-node-id="386:999" data-name="Student and project booking summary">
          <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[color:var(--a\/color\/maintenance,#750a1a)] w-full" data-node-id="386:1000">{`Student & project details`}</p>
          <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="386:1001">
            Aarav Sharma / STU-240187
          </p>
          <p className="font-['Space_Grotesk:Medium'] font-medium relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="386:1002">
            18 Dec 2026
          </p>
          <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="386:1003">
            A personal learning assistant powered by language models.
          </p>
        </div>
        <button className="absolute block cursor-pointer left-[452px] overflow-clip rounded-[var(--b\/radius\/2,2px)] size-[32px] top-[493.95px]" data-node-id="688:4948" data-name="Clear student name only">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[28px] left-[16px] text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[2px] w-[32px]" data-node-id="688:4949">
            ×
          </p>
        </button>
        <button className="absolute block cursor-pointer left-[892px] overflow-clip rounded-[var(--b\/radius\/2,2px)] size-[32px] top-[493.95px]" data-node-id="688:4953" data-name="Clear USN only">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[28px] left-[16px] text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[2px] w-[32px]" data-node-id="688:4954">
            ×
          </p>
        </button>
      </div>
      <div className="h-[800px] relative shrink-0 w-full" data-node-id="386:1004" data-name="Laboratory map">
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[72px] not-italic text-[10px] text-[color:var(--b\/color\/text,#20232a)] top-[35px] w-[1296px]" data-node-id="386:1005">
          02 / THE LAB, AT A GLANCE
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[72px] not-italic text-[52px] text-[color:var(--b\/color\/text,#20232a)] top-[66px] w-[1296px]" data-node-id="386:1006">
          A place for every idea.
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[72px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[134px] w-[1296px]" data-node-id="386:1007">
          Live PC Availability
        </p>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[72px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[166px] w-[1296px]" data-node-id="386:1008">
          Inventory preview · Choose a PC to view all existing records
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[72px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[216px] w-[421.333px]" data-node-id="386:1009">
          Laboratory
        </p>
        <button className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer font-['Space_Grotesk:Regular'] font-normal h-[44px] leading-[1.45] left-[72px] rounded-[var(--b\/radius\/8,8px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[240px] w-[421.333px]" data-node-id="386:1010" data-name="Laboratory filter">
          <p className="absolute left-[13px] text-[12px] top-[11px] w-[377.333px]" data-node-id="386:1011">
            Shared PC inventory
          </p>
          <p className="absolute left-[390.33px] text-[18px] top-[6px] w-[20px]" data-node-id="386:1012">
            ⌄
          </p>
        </button>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[509.33px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[216px] w-[421.333px]" data-node-id="386:1013">
          Availability
        </p>
        <button className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer font-['Space_Grotesk:Regular'] font-normal h-[44px] leading-[1.45] left-[509.33px] rounded-[var(--b\/radius\/8,8px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[240px] w-[421.333px]" data-node-id="386:1014" data-name="Availability filter">
          <p className="absolute left-[13px] text-[12px] top-[11px] w-[377.333px]" data-node-id="386:1015">
            All statuses
          </p>
          <p className="absolute left-[390.33px] text-[18px] top-[6px] w-[20px]" data-node-id="386:1016">
            ⌄
          </p>
        </button>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[946.67px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[216px] w-[421.333px]" data-node-id="386:1017">
          PC specifications
        </p>
        <button className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer font-['Space_Grotesk:Regular'] font-normal h-[44px] leading-[1.45] left-[946.67px] rounded-[var(--b\/radius\/8,8px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[240px] w-[421.333px]" data-node-id="386:1018" data-name="PC specifications filter">
          <p className="absolute left-[13px] text-[12px] top-[11px] w-[377.333px]" data-node-id="386:1019">
            All specifications
          </p>
          <p className="absolute left-[390.33px] text-[18px] top-[6px] w-[20px]" data-node-id="386:1020">
            ⌄
          </p>
        </button>
        <div className="absolute h-[400px] left-[72px] top-[320px] w-[850px]" data-node-id="386:1021" data-name="Lab A · 2 numbered workstations">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[425px] not-italic text-[9px] text-[color:var(--b\/color\/text,#20232a)] text-center top-0 w-[850px]" data-node-id="386:1022">
            TEACHING WALL / DISPLAY
          </p>
          <button className="absolute bg-[var(--b\/color\/inuse,#f2c8d5)] block border-2 border-[var(--b\/color\/heading,#20232a)] border-solid cursor-pointer h-[180px] left-0 rounded-[var(--b\/radius\/8,8px)] top-[40px] w-[413px]" data-node-id="386:1023" data-name="PC-01 · Available">
            <BIcon className="absolute left-[192.5px] size-[24px] top-[46px]" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[27px] left-[204.5px] not-italic text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[102px] w-[413px]" data-node-id="386:1025">
              PC-01 · Available
            </p>
          </button>
          <button className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] block cursor-pointer h-[180px] left-[437px] rounded-[var(--b\/radius\/8,8px)] top-[40px] w-[413px]" data-node-id="386:1026" data-name="PC-02 · Available">
            <BIcon className="absolute h-[29px] left-[191px] top-[61px] w-[52px]" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[27px] left-[206.5px] not-italic text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[104px] w-[413px]" data-node-id="386:1028">
              PC-02 · Under Maintenance
            </p>
          </button>
          <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[248px] w-[850px]" label="Choose a PC" />
        </div>
        <div className="absolute bg-[var(--b\/color\/available,#c5e2f5)] left-[72px] size-[10px] top-[721px]" data-node-id="386:1030" data-name="Available · 14 swatch" />
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[90px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[718px] w-[170px]" data-node-id="386:1031">
          Available · 1
        </p>
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] left-[284.5px] size-[10px] top-[721px]" data-node-id="386:1032" data-name="Reserved · 4 swatch" />
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[302.5px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[718px] w-[170px]" data-node-id="386:1033">
          Reserved · 0
        </p>
        <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] left-[497px] size-[10px] top-[721px]" data-node-id="386:1034" data-name="Occupied · 4 swatch" />
        <p className="[word-break:break-word] absolute font-['Sumana:Regular'] leading-[1.45] left-[515px] not-italic text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[718px] w-[170px]" data-node-id="386:1035">
          Occupied · 0
        </p>
        <div className="absolute bg-[#ededef] left-[709.5px] size-[10px] top-[721px]" data-node-id="386:1036" data-name="Maintenance · 2 swatch" />
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[350px] left-[954px] rounded-[var(--b\/radius\/8,8px)] top-[320px] w-[414px]" data-node-id="386:1037" data-name="Selected workstation">
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[24px] not-italic text-[10px] text-[color:var(--b\/color\/text,#20232a)] top-[22px] w-[366px]" data-node-id="386:1038">
            YOUR SELECTION
          </p>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[24px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[51px] w-[366px]" data-node-id="386:1039">
            PC-02
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[24px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[104px] w-[366px]" data-node-id="386:1040">
            Select an Available workstation to reserve.
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[24px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[138px] w-[366px]" data-node-id="386:1041">
            Intel Core i5 / 16 GB / 512 GB SSD
          </p>
          <button className="absolute bg-[var(--a\/color\/inuse,#975070)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[24px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[211px] w-[366px]" data-node-id="386:1042" data-name="B/Button">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:1042;70:884">
              Reserve this PC
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I386:1042;70:885" data-name="B/Icon">
              <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I386:1042;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
              </div>
            </div>
          </button>
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[24px] text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[290px] w-[366px]" data-node-id="386:1043">
            <p className="leading-[1.45] mb-0">Choose any existing Available PC</p>
            <p className="leading-[1.45]">from the full inventory.</p>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Unna:Regular'] leading-[1.45] left-[727.5px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[718px] w-[170px]" data-node-id="386:1044">
          Maintenance · 1
        </p>
        <p className="[word-break:break-word] absolute font-['Irish_Grover:Regular'] leading-[1.45] left-[72px] not-italic text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[750px] w-[1296px] whitespace-pre-wrap" data-node-id="386:1045">{`A = Available   R = Reserved   O = Occupied   M = Maintenance`}</p>
      </div>
      <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start px-[72px] py-[var(--b\/space\/32,32px)] relative shrink-0 w-full" data-node-id="386:1046" data-name="Reservations and access pass">
        <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4428">
          03 / YOUR LABORATORY, CONNECTED
        </p>
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="568:4429">
          Your lab sessions.
        </p>
        <div className="[word-break:break-word] content-start cursor-pointer flex flex-wrap font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/16,12px_16px)] items-start leading-[0] min-h-[44px] overflow-clip relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4430" data-name="Student workspace links">
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[140px]" data-node-id="568:4431">
            <p className="leading-[20px]">My Bookings</p>
          </a>
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[140px]" data-node-id="688:5121">
            <p className="leading-[20px]">Waiting List</p>
          </a>
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[180px]" data-node-id="568:4433">
            <p className="leading-[20px]">Booking QR codes</p>
          </a>
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[150px]" data-node-id="568:4435">
            <p className="leading-[20px]">Session History</p>
          </a>
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[140px]" data-node-id="568:4437">
            <p className="leading-[20px]">Notifications</p>
          </a>
          <button className="flex flex-col h-[44px] justify-center relative shrink-0 text-left w-[140px]" data-node-id="568:4439">
            <p className="leading-[20px]">Profile</p>
          </button>
          <a className="flex flex-col h-[44px] justify-center relative shrink-0 w-[140px]" data-node-id="568:4441">
            <p className="leading-[20px]">Logout</p>
          </a>
        </div>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,12px_24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:4443" data-name="Next and active sessions">
          <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[320px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4444" data-name="Upcoming Lab Session">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4446">
              Upcoming Lab Session
            </p>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4447">
              MEL-2026-001
            </p>
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4448">
              Sample Student · 1VE25CS075
            </p>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4449">
              AI Laboratory · PC 01
            </p>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4450">
              28 November 2026 · 10:00 AM – 11:00 AM
            </p>
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4451">
              Confirmed
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,12px_16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:4452" data-name="Upcoming booking actions">
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="View Details" />
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="View QR Code" />
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="View All Bookings" />
            </div>
          </div>
          <div className="bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[320px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4445" data-name="Active lab session">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4471">
              Latest Lab Session
            </p>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4472">
              MEL-2026-003
            </p>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4473">
              AI Laboratory · PC 02
            </p>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4474">
              27 November 2026 · 02:00 PM – 03:00 PM
            </p>
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4475">
              Active
            </p>
            <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:4476">
              Checked in at 02:01 PM · Example session
            </p>
            <div className="content-start flex flex-wrap gap-[var(--b\/space\/16,12px_16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:4477" data-name="Active session actions">
              <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="View session details" />
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="Open booking QR" />
              <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center min-w-[210px] px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[210px]" label="Session QR codes" />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4505" data-name="Recent activity">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:4506">
            Recent activity
          </p>
          <div className="content-start cursor-pointer flex flex-wrap gap-[var(--b\/space\/16,12px_16px)] items-start overflow-clip relative shrink-0 text-left w-full" data-node-id="568:4507" data-name="Activity records">
            <button className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[280px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4508" data-name="Booking confirmed">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:4509">
                Booking confirmed
              </p>
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4510">
                MEL-2026-001 · PC 01 · 28 Nov
              </p>
            </button>
            <button className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[280px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4512" data-name="Session completed">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:4513">
                Session completed
              </p>
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4514">
                MEL-2026-004 · 59 minutes
              </p>
            </button>
            <button className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[280px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4516" data-name="Booking cancelled">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:4517">
                Booking cancelled
              </p>
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4518">
                MEL-2026-005 · No session
              </p>
            </button>
            <button className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-[280px] overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="568:4520" data-name="QR check-in recorded">
              <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:4521">
                QR check-in recorded
              </p>
              <p className="font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] tracking-[0.5px] w-full" data-node-id="568:4522">
                MEL-2026-003 · 02:01 PM
              </p>
            </button>
          </div>
        </div>
        <div className="[word-break:break-word] content-start cursor-pointer flex flex-wrap font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/16,12px_16px)] items-start leading-[0] overflow-clip relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:4524" data-name="Activity and empty preview controls">
          <a className="block h-[24px] relative shrink-0 w-[260px]" data-node-id="568:4525">
            <p className="leading-[20px]">All notifications</p>
          </a>
          <button className="block h-[24px] relative shrink-0 text-left w-[260px]" data-node-id="568:4527">
            <p className="leading-[20px]">Preview no upcoming sessions</p>
          </button>
          <button className="block h-[24px] relative shrink-0 text-left w-[260px]" data-node-id="568:4529">
            <p className="leading-[20px]">Restore upcoming session</p>
          </button>
        </div>
      </div>
      <div className="h-[530px] relative shrink-0 w-full" data-node-id="386:1236" data-name="Recommendations and notifications">
        <p className="[word-break:break-word] absolute font-['Idiqlat:Regular'] leading-[1.45] left-[72px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[1296px]" data-node-id="386:1237">
          04 / A LITTLE INTELLIGENCE. A LOT OF POSSIBILITY.
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[72px] not-italic text-[48px] text-[color:var(--b\/color\/text,#20232a)] top-[68px] w-[824px]" data-node-id="386:1238">
          A smarter way to work.
        </p>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[290px] left-[72px] rounded-[var(--b\/radius\/8,8px)] top-[150px] w-[264px]" data-node-id="386:1239" data-name="Power for your next build.">
          <div className="absolute h-[290px] left-[-1px] top-[-1px] w-[264px]" data-node-id="386:1240" data-name="Translucent hardware backdrop">
            <img alt="" className="absolute inset-0 max-w-none object-cover opacity-12 pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
          </div>
          <div className="absolute backdrop-blur-[9px] bg-[var(--b\/color\/surface,#f4f5f7)] h-[290px] left-[-1px] opacity-85 top-[-1px] w-[264px]" data-node-id="386:1241" data-name="Glass reading surface" />
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[19px] not-italic text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[17px] w-[224px]" data-node-id="386:1242">
            01 / MATCHED TO YOUR TASK
          </p>
          <BIcon className="absolute left-[19px] size-[24px] top-[51px]" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[19px] not-italic text-[28px] text-[color:var(--b\/color\/text,#20232a)] top-[90px] w-[224px]" data-node-id="386:1244">
            Power for your next build.
          </p>
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[19px] text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[169px] w-[224px]" data-node-id="386:1245">
            <p className="leading-[1.45] mb-0">PC-02 · Intel i7 · 16 GB RAM</p>
            <p className="leading-[1.45]">512 GB SSD for everyday development.</p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Space_Grotesk:Regular'] font-normal h-[44px] justify-center leading-[0] left-[19px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[262px] w-[224px]" data-node-id="386:1246">
            <p className="leading-[1.45]">Explore PC-02 ↗</p>
          </button>
        </div>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[290px] left-[352px] rounded-[var(--b\/radius\/8,8px)] top-[150px] w-[264px]" data-node-id="386:1247" data-name="A quieter kind of productive.">
          <div className="absolute h-[290px] left-[-1px] top-[-1px] w-[264px]" data-node-id="386:1248" data-name="Translucent hardware backdrop">
            <img alt="" className="absolute inset-0 max-w-none object-cover opacity-12 pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
          </div>
          <div className="absolute backdrop-blur-[9px] bg-[var(--b\/color\/surface,#f4f5f7)] h-[290px] left-[-1px] opacity-85 top-[-1px] w-[264px]" data-node-id="386:1249" data-name="Glass reading surface" />
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[19px] not-italic text-[13px] text-[color:var(--b\/color\/text,#20232a)] top-[17px] w-[224px]" data-node-id="386:1250">
            02 / FIND YOUR FOCUS
          </p>
          <BIcon className="absolute left-[19px] size-[24px] top-[51px]" glyph="Clock" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[19px] not-italic text-[28px] text-[color:var(--b\/color\/text,#20232a)] top-[90px] w-[224px]" data-node-id="386:1252">
            A quieter kind of productive.
          </p>
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[19px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[169px] w-[224px]" data-node-id="386:1253">
            <p className="leading-[1.45] mb-0">Lab A · 12:00–14:00</p>
            <p className="leading-[1.45]">Choose an available session.</p>
          </div>
          <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Space_Grotesk:Regular'] font-normal h-[44px] justify-center leading-[0] left-[19px] text-[15px] text-[color:var(--b\/color\/text,#20232a)] top-[263px] w-[224px]" data-node-id="386:1254">
            <p className="leading-[1.45]">Explore available hours ↗</p>
          </a>
        </div>
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[290px] left-[632px] rounded-[var(--b\/radius\/8,8px)] top-[150px] w-[264px]" data-node-id="386:1255" data-name="Plans changed? There’s room.">
          <div className="absolute h-[290px] left-[-1px] top-[-1px] w-[264px]" data-node-id="386:1256" data-name="Translucent hardware backdrop">
            <img alt="" className="absolute inset-0 max-w-none object-cover opacity-12 pointer-events-none size-full" src={imgGlassWorkstationHomepageArtwork} />
          </div>
          <div className="absolute backdrop-blur-[9px] bg-[var(--b\/color\/surface,#f4f5f7)] h-[290px] left-[-1px] opacity-85 top-[-1px] w-[264px]" data-node-id="386:1257" data-name="Glass reading surface" />
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Sans_Devanagari:Regular'] leading-[1.45] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[17px] w-[224px]" data-node-id="386:1258">
            03 / KEEP YOUR OPTIONS OPEN
          </p>
          <BIcon className="absolute left-[19px] size-[24px] top-[51px]" glyph="Arrow" />
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[19px] not-italic text-[28px] text-[color:var(--b\/color\/text,#20232a)] top-[90px] w-[224px]" data-node-id="386:1260">
            Plans changed? There’s room.
          </p>
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[19px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[169px] w-[224px]" data-node-id="386:1261">
            <p className="leading-[1.45] mb-0">Try 12:00–14:00 in Lab A.</p>
            <p className="leading-[1.45]">Full session? Join the waitlist.</p>
          </div>
          <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Space_Grotesk:Regular'] font-normal h-[44px] justify-center leading-[0] left-[19px] text-[15px] text-[color:var(--b\/color\/text,#20232a)] top-[263px] w-[224px]" data-node-id="386:1262">
            <p className="leading-[1.45]">Join waitlist ↗</p>
          </a>
        </div>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[928px] not-italic text-[32px] text-[color:var(--b\/color\/text,#20232a)] top-[68px] w-[440px]" data-node-id="386:1263">
          Notifications
        </p>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Space_Grotesk:Regular'] font-normal h-[44px] justify-center leading-[0] left-[928px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[120.5px] w-[440px]" data-node-id="386:1264">
          <p className="leading-[1.45]">View all notifications →</p>
        </a>
        <button className="absolute bg-[var(--b\/color\/border,#20232a)] block cursor-pointer h-px left-[928px] top-[147px] w-[440px]" data-node-id="386:1265" data-name="Notification divider" />
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] left-[928px] size-[5px] top-[159px]" data-node-id="386:1266" data-name="Unread indicator" />
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[155px] w-[420px]" data-node-id="386:1267">
          <p className="leading-[1.45]">Booking confirmed</p>
        </button>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[178px] w-[420px]" data-node-id="386:1268">
          <p className="leading-[1.45]">MEL-2026-001 · PC 01 · 28 Nov, 10:00–11:00</p>
        </button>
        <a className="absolute bg-[var(--b\/color\/border,#20232a)] block cursor-pointer h-px left-[928px] top-[216px] w-[440px]" data-node-id="386:1269" data-name="Notification divider" />
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] left-[928px] size-[5px] top-[228px]" data-node-id="386:1270" data-name="Unread indicator" />
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[224px] w-[420px]" data-node-id="386:1271">
          <p className="leading-[1.45]">QR check-in recorded</p>
        </button>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[247px] w-[420px]" data-node-id="386:1272">
          <p className="leading-[1.45]">MEL-2026-003 · PC 02 · 27 Nov, 02:01 PM</p>
        </button>
        <a className="absolute bg-[var(--b\/color\/border,#20232a)] block cursor-pointer h-px left-[928px] top-[285px] w-[440px]" data-node-id="386:1273" data-name="Notification divider" />
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] left-[928px] size-[5px] top-[297px]" data-node-id="386:1274" data-name="Unread indicator" />
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[293px] w-[420px]" data-node-id="386:1275">
          <p className="leading-[1.45]">QR check-out · Session completed</p>
        </button>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[316px] w-[420px]" data-node-id="386:1276">
          <p className="leading-[1.45]">MEL-2026-004 · 26 Nov, 10:01 AM</p>
        </button>
        <a className="absolute bg-[var(--b\/color\/border,#20232a)] block cursor-pointer h-px left-[928px] top-[354px] w-[440px]" data-node-id="386:1277" data-name="Notification divider" />
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] left-[928px] size-[5px] top-[366px]" data-node-id="386:1278" data-name="Unread indicator" />
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[362px] w-[420px]" data-node-id="386:1279">
          <p className="leading-[1.45]">Cancellation confirmed</p>
        </button>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[385px] w-[420px]" data-node-id="386:1280">
          <p className="leading-[1.45]">MEL-2026-005 · 25 November 2026</p>
        </button>
        <a className="absolute bg-[var(--b\/color\/border,#20232a)] block cursor-pointer h-px left-[928px] top-[423px] w-[440px]" data-node-id="386:1281" data-name="Notification divider" />
        <div className="absolute bg-[var(--b\/color\/available,#c5e2f5)] left-[928px] size-[5px] top-[435px]" data-node-id="386:1282" data-name="Unread indicator" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[431px] w-[420px]" data-node-id="386:1283">
          <p className="leading-[1.45]">Waiting-list update</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[945px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] top-[454px] w-[420px]" data-node-id="386:1284">
          <p className="leading-[1.45]">View your request and current position ↗</p>
        </a>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[72px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[484px] w-[1296px]" data-node-id="386:1285">
          Suggestions and notifications shown with example data.
        </p>
      </div>
      <div className="bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[210px] relative shrink-0 w-full" data-node-id="386:1286" data-name="Footer">
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[40px] left-[72px] text-[32px] text-[color:var(--b\/color\/text,#20232a)] top-[36px] tracking-[0.5px] w-[250px]" data-node-id="386:1287">
          MELIORA
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.08] left-[72px] not-italic text-[22px] text-[color:var(--b\/color\/text,#20232a)] top-[86px] w-[1296px]" data-node-id="386:1288">
          Space to think. Tools to build.
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[860px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] w-[85px]" data-node-id="386:1289">
          About
        </p>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-px left-[72px] top-[142px] w-[1296px]" data-node-id="386:1290" data-name="Footer divider" />
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.45] left-[72px] not-italic text-[9px] text-[color:var(--b\/color\/text,#20232a)] top-[163px] w-[1296px]" data-node-id="386:1291">
          © 2026 MELIORA / THE DIGITAL COMMONS
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[72px] text-[10px] text-[color:var(--b\/color\/text,#20232a)] top-[184px] w-[1296px]" data-node-id="386:1292">
          Your workstation. Your schedule. Your productivity.
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[957px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] w-[110px]" data-node-id="466:10748">
          Help Centre
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[1080px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] w-[80px]" data-node-id="466:10749">
          Contact
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.45] left-[1185px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] w-[170px]" data-node-id="466:10750">
          Privacy Policy
        </p>
      </div>
      <button className="absolute bg-[#ffffff00] block cursor-pointer h-[44px] left-[860px] top-[4628px] w-[85px]" data-node-id="466:10033" data-name="Footer / About" />
      <button className="absolute bg-[#ffffff00] block cursor-pointer h-[44px] left-[957px] top-[4628px] w-[110px]" data-node-id="466:10035" data-name="Footer / Help Centre" />
      <button className="absolute bg-[#ffffff00] block cursor-pointer h-[44px] left-[1080px] top-[4628px] w-[80px]" data-node-id="466:10037" data-name="Footer / Contact" />
      <button className="absolute bg-[#ffffff00] block cursor-pointer h-[44px] left-[1185px] top-[4628px] w-[170px]" data-node-id="466:10039" data-name="Footer / Privacy Policy" />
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System A / UI label: Font(family: "Space Grotesk", style: Medium, size: 14, weight: 500, lineHeight: 20, letterSpacing: 0), MELIORA / System B / Body large: Font(family: "Manrope", style: Regular, size: 18, weight: 400, lineHeight: 28, letterSpacing: 0), MELIORA / System B / H2: Font(family: "Cormorant Garamond", style: Light, size: 64, weight: 300, lineHeight: 68, letterSpacing: -0.5), MELIORA / System B / H4: Font(family: "Manrope", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), MELIORA/System B/Frosted glass: Effect(type: BACKGROUND_BLUR, radius: 18).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Dropdown
**Node ID:** 70:964

System B only. Closed / Open / Disabled. Preserve the same laboratory options across both systems.

## B/Workstation card
**Node ID:** 70:1167

System B only. 24 px padding, nested Status and Button instances, editable Title and Metadata.

## B/Status
**Node ID:** 70:1072

System B only. State owns the status label and icon; do not override their semantic meaning.

## B/Input
**Node ID:** 70:930

System B only. Default, Focus, Error, Disabled. Label + Value text properties.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.