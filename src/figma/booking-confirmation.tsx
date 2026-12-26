const assetPathPrefix = "https://www.figma.com/api/mcp/asset/fea4ef54-f302-4d40-b397-5e3a26acd9b5";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgCompletedStep = `${assetPathPrefix}/16c764cfea43f6b7.svg`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgConfirmationIconBackground = `${assetPathPrefix}/f79730732ea3b9e1.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/3a68f9f36fae991e.svg`;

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

export default function Component07BookingConfirmation() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:2049" data-name="07 · Booking confirmation">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:2050" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:2051" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:2051;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:2051;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:2051;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:2051;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:2051;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:2051;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:2051;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:2052">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:2053">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:2054" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:2055" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:2056">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2057">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:2058" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:2059" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:2060">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2061">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:2062" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:2063" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:2064">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2065">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:2066" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:2067" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:2068">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2069">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:2070" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:2071" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:2072">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2073">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:2074" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:2075" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:2076">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:2077">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:2078">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:2079">
        Booking Confirmed
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:2080">
        Sample Student / 1VE25CS075
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:2081" data-name="Booking content">
        <div className="absolute bg-[var(--b\/color\/background,white)] border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid h-[548px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[832px]" data-node-id="386:2082" data-name="Confirmed reservation ticket">
          <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[188px] left-[-1px] rounded-[var(--b\/radius\/12,12px)] top-[-1px] w-[832px]" data-node-id="386:2083" data-name="Your AI PC is reserved">
            <div className="absolute left-[32px] size-[72px] top-[44px]" data-node-id="386:2084" data-name="Confirmation icon background">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgConfirmationIconBackground} />
            </div>
            <div className="absolute left-[50px] size-[36px] top-[62px]" data-node-id="386:2085" data-name="Booking success">
              <div className="absolute left-[3px] size-[30px] top-[3px]" data-node-id="I386:2085;70:723" data-name="System B Check glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBCheckGlyph} />
              </div>
            </div>
            <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[136px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[30px] w-[664px]" data-node-id="386:2086">
              Your AI PC is Reserved!
            </p>
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[136px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[96px] w-[664px]" data-node-id="386:2087">
              Project / StudyMate · Prototype booking only.
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[31px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[223px] tracking-[1.5px] w-[368px]" data-node-id="386:2088">
            BOOKING ID
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[31px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[251px] w-[368px]" data-node-id="386:2089">
            MEL-2026-006
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[431px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[223px] tracking-[1.5px] w-[368px]" data-node-id="386:2090">
            SELECTED PC ID
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[431px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[251px] w-[368px]" data-node-id="386:2091">
            PC 02
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[31px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[319px] tracking-[1.5px] w-[368px]" data-node-id="386:2092">
            BOOKING DATE
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[31px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[347px] w-[368px]" data-node-id="386:2093">
            30 November 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[431px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[319px] tracking-[1.5px] w-[368px]" data-node-id="386:2094">
            TIME SLOT
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[431px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[347px] w-[368px]" data-node-id="386:2095">
            13:00–14:00 IST
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[31px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[415px] tracking-[1.5px] w-[368px]" data-node-id="386:2096">
            SESSION DURATION
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[31px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[443px] w-[368px]" data-node-id="386:2097">
            1 hour
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[431px] not-italic opacity-65 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[415px] tracking-[1.5px] w-[368px]" data-node-id="386:2098">
            LABORATORY
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[431px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[443px] w-[368px]" data-node-id="386:2099">
            AI Laboratory
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[23px] rounded-[var(--b\/radius\/12,12px)] top-[503px] w-[784px]" data-node-id="386:2100" data-name="Confirmation receipt status">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[16px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[7px] w-[752px]" data-node-id="386:2101">
              Confirmed
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[548px] left-[864px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-0 w-[416px]" data-node-id="386:2102" data-name="Booking Rules">
          <p className="absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[28px] text-[26px] top-[24px] w-[360px]" data-node-id="386:2103">
            Booking Rules
          </p>
          <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[28px] opacity-70 text-[14px] top-[68px] w-[360px]" data-node-id="386:2104">
            A little preparation. A better session.
          </p>
          <div className="absolute bg-[var(--b\/palette\/pure-white,white)] h-[88px] left-[20px] rounded-[var(--b\/radius\/12,12px)] top-[112px] w-[376px]" data-node-id="386:2105" data-name="01 / ONE ACTIVE BOOKING">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[16px] opacity-70 text-[11px] top-[12px] tracking-[1.5px] w-[344px]" data-node-id="386:2106">
              01 / SELECTED BOOKING
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[16px] text-[14px] top-[40px] w-[344px]" data-node-id="386:2107">
              Each sample booking has its own session status.
            </p>
          </div>
          <div className="absolute bg-[var(--b\/palette\/pure-white,white)] h-[88px] left-[20px] rounded-[var(--b\/radius\/12,12px)] top-[216px] w-[376px]" data-node-id="386:2108" data-name="02 / YOUR SESSION WINDOW">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[16px] opacity-70 text-[11px] top-[12px] tracking-[1.5px] w-[344px]" data-node-id="386:2109">
              02 / YOUR SESSION WINDOW
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[16px] text-[14px] top-[40px] w-[344px]" data-node-id="386:2110">
              Maximum booking duration: 2 hours.
            </p>
          </div>
          <div className="absolute bg-[var(--b\/palette\/pure-white,white)] h-[88px] left-[20px] rounded-[var(--b\/radius\/12,12px)] top-[320px] w-[376px]" data-node-id="386:2111" data-name="03 / ARRIVE ON TIME">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[16px] opacity-70 text-[11px] top-[12px] tracking-[1.5px] w-[344px]" data-node-id="386:2112">
              03 / ARRIVE ON TIME
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[16px] text-[14px] top-[40px] w-[344px]" data-node-id="386:2113">
              Check-in grace period: 10 minutes.
            </p>
          </div>
          <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] h-[88px] left-[20px] rounded-[var(--b\/radius\/12,12px)] top-[424px] w-[376px]" data-node-id="386:2114" data-name="04 / WE’LL REMIND YOU">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[16px] opacity-70 text-[11px] top-[12px] tracking-[1.5px] w-[344px]" data-node-id="386:2115">
              04 / PROTOTYPE REMINDER
            </p>
            <div className="absolute font-['Inter:Regular'] font-normal leading-[0] left-[16px] text-[14px] top-[40px] w-[344px]" data-node-id="386:2116">
              <p className="leading-[22px] mb-0">Reminder preview only.</p>
              <p className="leading-[22px]">No email or push notification is sent.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:2117" data-name="Booking actions">
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-0 not-italic opacity-75 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[680px]" data-node-id="386:2118">
          Arrive within 10 minutes of your selected start time.
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Go to My Bookings" />
        <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[736px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="View session QR" />
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:2120" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:2121">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:2122">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:2123">
        <p className="leading-[20px]">Sample Student / 1VE25CS075</p>
      </button>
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Eyebrow: Font(family: "Inter", style: Semi Bold, size: 11, weight: 600, lineHeight: 16, letterSpacing: 1.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / Booking / Label: Font(family: "Inter", style: Medium, size: 14, weight: 500, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Heading: Font(family: "DM Serif Display", style: Regular, size: 40, weight: 400, lineHeight: 48, letterSpacing: 0), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / Booking / Section: Font(family: "DM Serif Display", style: Regular, size: 26, weight: 400, lineHeight: 34, letterSpacing: 0), MELIORA / Booking / Small: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 22, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Navigation
**Node ID:** 70:1383

System B only. Retain existing route targets; do not change destination behavior when using this visual component.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.