const assetPathPrefix = "https://www.figma.com/api/mcp/asset/559b55d6-7260-486e-904a-fa42fa0f5669";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgCompletedStep = `${assetPathPrefix}/16c764cfea43f6b7.svg`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgUpcomingStep = `${assetPathPrefix}/3324a9df3af2f7c1.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Arrow" | "Check";
};

function BIcon({ className, glyph = "Arrow" }: BIconProps) {
  const isCheck = glyph === "Check";
  return (
    <div className={className || "relative size-[24px]"} id={isCheck ? "node-70_722" : "node-70_719"}>
      {glyph === "Arrow" && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:720" data-name="System B Arrow glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph} />
        </div>
      )}
      {isCheck && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:723" data-name="System B Check glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBCheckGlyph} />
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
          <BIcon className="relative shrink-0 size-[24px]" />
        </>
      )}
    </div>
  );
}

export default function Component06BookingSummary() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:1966" data-name="06 · Booking summary">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:1967" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:1968" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:1968;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:1968;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1968;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:1968;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1968;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:1968;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:1968;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:1969">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:1970">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:1971" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:1972" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1973">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1974">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1975" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:1976" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1977">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1978">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1979" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:1980" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1981">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1982">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1983" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:1984" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1985">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1986">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1987" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:1988" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:1989">
          05
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1990">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1991" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:1992" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1993">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1994">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:1995">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:1996">
        Booking Summary
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:1997">
        Review your booking details before confirming.
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:1998" data-name="Booking content">
        <div className="absolute bg-[var(--b\/color\/background,white)] border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid h-[548px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[832px]" data-node-id="386:1999" data-name="Your booking details">
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[31px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[23px] w-[500px]" data-node-id="386:2000">
            Your reservation
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[599px] rounded-[var(--b\/radius\/12,12px)] top-[27px] w-[200px]" data-node-id="386:2001" data-name="Ready to confirm">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[16px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[168px]" data-node-id="386:2002">
              Ready to confirm
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[31px] not-italic opacity-60 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[99px] tracking-[1.5px] w-[352px]" data-node-id="386:2003">
            STUDENT INFORMATION
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[31px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[131px] w-[144px]" data-node-id="386:2004">
            Student Name
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[183px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[127px] w-[200px]" data-node-id="386:2005">
            Sample Student
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[31px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[169px] w-[144px]" data-node-id="386:2006">
            USN
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[183px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[165px] w-[200px]" data-node-id="386:2007">
            STU-240187
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[447px] not-italic opacity-60 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[99px] tracking-[1.5px] w-[352px]" data-node-id="386:2008">
            PROJECT INFORMATION
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[447px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[131px] w-[136px]" data-node-id="386:2009">
            Project Name
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[591px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[127px] w-[208px]" data-node-id="386:2010">
            StudyMate
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[447px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[169px] w-[136px]" data-node-id="386:2011">
            Project Deadline
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[591px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[165px] w-[208px]" data-node-id="386:2012">
            18 Dec 2026
          </p>
          <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-px left-[31px] top-[217px] w-[768px]" data-node-id="386:2013" data-name="Summary section divider" />
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[31px] not-italic opacity-60 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[251px] tracking-[1.5px] w-[352px]" data-node-id="386:2014">
            WORKSTATION INFORMATION
          </p>
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[31px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[281px] w-[352px]" data-node-id="386:2015">
            PC-02
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[31px] rounded-[var(--b\/radius\/12,12px)] top-[331px] w-[124px]" data-node-id="386:2016" data-name="PC availability · Available">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[12px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[100px]" data-node-id="386:2017">
              ✓ Available
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[31px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[375px] w-[352px]" data-node-id="386:2018">
            Selected inventory workstation
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[447px] not-italic opacity-60 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[251px] tracking-[1.5px] w-[352px]" data-node-id="386:2019">
            SESSION INFORMATION
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[447px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[285px] w-[136px]" data-node-id="386:2020">
            Booking Date
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[591px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[281px] w-[208px]" data-node-id="386:2021">
            30 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[447px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[323px] w-[136px]" data-node-id="386:2022">
            Time Slot
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[591px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[319px] w-[208px]" data-node-id="386:2023">
            13:00–14:00 IST
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[447px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[361px] w-[136px]" data-node-id="386:2024">
            Session Duration
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[591px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[357px] w-[208px]" data-node-id="386:2025">
            1 hour
          </p>
          <div className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[96px] left-[31px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[423px] w-[768px]" data-node-id="386:2026" data-name="Session purpose">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[20px] opacity-60 text-[11px] top-[12px] tracking-[1.5px] w-[728px]" data-node-id="386:2027">
              SESSION PURPOSE
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[20px] text-[14px] top-[44px] w-[728px]" data-node-id="386:2028">
              A personal learning assistant powered by language models.
            </p>
          </div>
        </div>
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[548px] left-[864px] rounded-[var(--b\/radius\/12,12px)] top-0 w-[416px]" data-node-id="386:2029" data-name="Automatic booking confirmation">
          <div className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[0] left-[32px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[28px] w-[352px]" data-node-id="386:2030">
            <p className="leading-[34px] mb-0">One last look.</p>
            <p className="leading-[34px]">Then it’s yours.</p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[32px] not-italic opacity-85 text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] w-[352px]" data-node-id="386:2031">
            Confirm your details and we’ll reserve your workstation immediately if the slot is still available.
          </p>
          <div className="absolute bg-[var(--b\/palette\/pure-white,white)] h-[148px] left-[24px] rounded-[var(--b\/radius\/12,12px)] top-[240px] w-[368px]" data-node-id="386:2032" data-name="Booking readiness checks">
            <BIcon className="absolute left-[16px] size-[24px] top-[20px]" glyph="Check" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[52px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[22px] w-[300px]" data-node-id="386:2034">
              Your session is ready for confirmation
            </p>
            <BIcon className="absolute left-[16px] size-[24px] top-[60px]" glyph="Check" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[52px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[62px] w-[300px]" data-node-id="386:2036">
              Session within the 2-hour limit
            </p>
            <BIcon className="absolute left-[16px] size-[24px] top-[100px]" glyph="Check" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[52px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[102px] w-[300px]" data-node-id="386:2038">
              Workstation availability is checked at confirmation.
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[32px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[416px] w-[352px]" data-node-id="386:2039">
            Availability is rechecked when you confirm.
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[32px] not-italic opacity-80 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[456px] w-[352px]" data-node-id="386:2040">
            If the slot is no longer available, you’ll be asked to choose another time. No overlapping booking will be created.
          </p>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:2041" data-name="Booking actions">
        <BButton appearance="Secondary" className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Edit Details" />
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[560px] not-italic opacity-70 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[440px]" data-node-id="386:2043">
          Available slot + confirmation = reserved.
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Confirm Booking" />
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:2045" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:2046">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:2047">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:2048">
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