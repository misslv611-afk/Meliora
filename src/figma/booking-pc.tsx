const assetPathPrefix = "https://www.figma.com/api/mcp/asset/d89e5e1c-b548-4b13-91c2-0b9c16d2b832";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBCheckGlyph = `${assetPathPrefix}/5fd9f16dab19bf64.svg`;
const imgSystemBWrenchGlyph = `${assetPathPrefix}/0775f18c9bdd58f2.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgSystemBWorkstationImage = `${assetPathPrefix}/32780487c5d601b2.png`;
const imgCompletedStep = `${assetPathPrefix}/16c764cfea43f6b7.svg`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgUpcomingStep = `${assetPathPrefix}/3324a9df3af2f7c1.svg`;
const imgAvailableIndicator = `${assetPathPrefix}/3f91c586c66b4181.svg`;
const imgBookedIndicator = `${assetPathPrefix}/c64ed9f12a2c7213.svg`;
const imgUnderMaintenanceIndicator = `${assetPathPrefix}/e03f33ec81108644.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Arrow" | "Check" | "Wrench";
};

function BIcon({ className, glyph = "Arrow" }: BIconProps) {
  const isCheck = glyph === "Check";
  const isWrench = glyph === "Wrench";
  return (
    <div className={className || "relative size-[24px]"} id={isWrench ? "node-70_730" : isCheck ? "node-70_722" : "node-70_719"}>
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
      {isWrench && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:731" data-name="System B Wrench glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBWrenchGlyph} />
        </div>
      )}
    </div>
  );
}

type BButtonProps = {
  className?: string;
  appearance?: "Primary";
  label?: string;
  state?: "Default";
};

function BButton({ className, appearance = "Primary", label = "Book a slot", state = "Default" }: BButtonProps) {
  return (
    <div className={className || "bg-[var(--b\\/color\\/action,#20232a)] content-stretch flex gap-[12px] h-[var(--b\\/control\\/56,56px)] items-center px-[var(--b\\/space\\/24,24px)] relative rounded-[var(--b\\/radius\\/2,2px)] w-[256px]"} data-node-id="70:883">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)]" data-node-id="70:884">
        {label}
      </p>
      <div className="relative shrink-0 size-[24px]" data-node-id="70:885" data-name="B/Icon">
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I70:885;70:720" data-name="System B Arrow glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
        </div>
      </div>
    </div>
  );
}

export default function Component04PcSelection() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:1754" data-name="04 · PC selection">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:1755" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:1756" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:1756;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:1756;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1756;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:1756;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1756;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:1756;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:1756;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:1757">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:1758">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:1759" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:1760" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1761">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1762">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1763" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:1764" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1765">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1766">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1767" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:1768" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:1769">
          03
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1770">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1771" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:1772" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1773">
          04
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1774">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1775" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:1776" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1777">
          05
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1778">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1779" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:1780" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1781">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1782">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:1783">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:1784">
        Choose Your Premium AI PC
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:1785">
        Current PC status is shown below. Future-date sample sessions remain bookable.
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:1786" data-name="Booking content">
        <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border-2 border-[var(--b\/color\/action,#20232a)] border-solid cursor-pointer h-[390px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[440px]" data-node-id="386:1787" data-name="Selected inventory workstation">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[48px] left-[22px] text-[40px] text-[color:var(--b\/color\/heading,#20232a)] text-left top-[20px] tracking-[-0.5px] w-[180px]" data-node-id="I386:1787;70:1168">
            PC-02
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[22px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[86px] w-[392px]" data-node-id="I386:1787;70:1169">
            Intel Core i5 / 16 GB / 512 GB SSD
          </p>
          <div className="absolute bg-[var(--b\/color\/available,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch flex gap-[8px] h-[36px] items-center left-[214px] px-[12px] rounded-[var(--b\/radius\/999,999px)] top-[26px] w-[200px]" data-node-id="I386:1787;70:1170" data-name="B/Status">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Check" />
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="I386:1787;70:1170;70:1054">
              In use
            </p>
          </div>
          <div className="absolute h-[136px] left-[22px] top-[130px] w-[392px]" data-node-id="I386:1787;70:1176" data-name="System B workstation image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSystemBWorkstationImage} />
          </div>
          <div className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[22px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[304px] w-[256px]" data-node-id="I386:1787;70:1177" data-name="B/Button">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:1787;70:1177;70:884">
              Choose workstation
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I386:1787;70:1177;70:885" data-name="B/Icon">
              <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I386:1787;70:1177;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
              </div>
            </div>
          </div>
        </button>
        <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[134px] left-0 not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[414px] w-[440px]" data-node-id="386:1788" data-name="PC-01 capabilities">
          <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[24px] text-[11px] top-[18px] tracking-[1.5px] w-[392px]" data-node-id="386:1789">
            SELECTED INVENTORY WORKSTATION
          </p>
          <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[24px] text-[14px] top-[48px] w-[392px]" data-node-id="386:1790">
            Intel Core i5 / 16 GB / 512 GB SSD
          </p>
          <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[24px] opacity-75 text-[14px] top-[78px] w-[392px]" data-node-id="386:1791">
            Choose a PC, then schedule a future sample session.
          </p>
          <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[24px] text-[12px] top-[106px] w-[392px]" data-node-id="386:1792">
            ✓ Selected for StudyMate
          </p>
        </div>
        <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border-[length:var(--b\/border\/1,1px)] border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[390px] left-[464px] rounded-[var(--b\/radius\/12,12px)] top-0 w-[440px]" data-node-id="386:1793" data-name="PC-02 · In use now / future-date booking">
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[48px] left-[23px] text-[40px] text-[color:var(--b\/color\/heading,#20232a)] text-left top-[21px] tracking-[-0.5px] w-[180px]" data-node-id="I386:1793;70:1168">
            PC-02
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[23px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[87px] w-[392px]" data-node-id="I386:1793;70:1169">
            Intel Core i5 / 16 GB / 512 GB SSD
          </p>
          <div className="absolute bg-[var(--b\/color\/maintenance,#f1b9b5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch flex gap-[8px] h-[36px] items-center left-[215px] px-[12px] rounded-[var(--b\/radius\/999,999px)] top-[27px] w-[200px]" data-node-id="I386:1793;70:1170" data-name="B/Status">
            <BIcon className="relative shrink-0 size-[24px]" glyph="Wrench" />
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left" data-node-id="I386:1793;70:1170;70:1065">
              In use
            </p>
          </div>
          <div className="absolute h-[136px] left-[23px] top-[131px] w-[392px]" data-node-id="I386:1793;70:1176" data-name="System B workstation image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSystemBWorkstationImage} />
          </div>
          <div className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[23px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[305px] w-[256px]" data-node-id="I386:1793;70:1177" data-name="B/Button">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I386:1793;70:1177;70:884">
              Select workstation
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I386:1793;70:1177;70:885" data-name="B/Icon">
              <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I386:1793;70:1177;70:885;70:720" data-name="System B Arrow glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
              </div>
            </div>
          </div>
        </button>
        <div className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[134px] left-[464px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[414px] w-[440px]" data-node-id="386:1794" data-name="PC-02 capabilities">
          <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[24px] text-[11px] top-[18px] tracking-[1.5px] w-[392px]" data-node-id="386:1795">
            MODEL DEVELOPMENT
          </p>
          <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[24px] text-[14px] top-[48px] w-[392px]" data-node-id="386:1796">
            Intel Core i5 / 16 GB / 512 GB SSD
          </p>
          <p className="absolute font-['Inter:Regular'] font-normal leading-[22px] left-[24px] opacity-75 text-[14px] top-[78px] w-[392px]" data-node-id="386:1797">
            In use now · Future-date preset is bookable
          </p>
          <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[24px] text-[12px] top-[106px] w-[392px]" data-node-id="386:1798">
            In use
          </p>
        </div>
        <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[548px] left-[928px] rounded-[var(--b\/radius\/12,12px)] top-0 w-[352px]" data-node-id="386:1799" data-name="Your workspace at a glance">
          <div className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[0] left-[28px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[28px] w-[296px]" data-node-id="386:1800">
            <p className="leading-[34px] mb-0">Power, reserved</p>
            <p className="leading-[34px]">just for you.</p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[28px] not-italic opacity-80 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[116px] w-[296px]" data-node-id="386:1801">
            Dedicated workstations for your most ambitious ideas.
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[28px] not-italic opacity-70 text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[200px] tracking-[1.5px] w-[296px]" data-node-id="386:1802">
            BUILT FOR YOUR PROJECT
          </p>
          <div className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[0] left-[28px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[236px] w-[296px]" data-node-id="386:1803">
            <p className="leading-[24px] mb-0">GPU-accelerated training</p>
            <p className="leading-[24px] mb-0">Preconfigured AI tools</p>
            <p className="leading-[24px]">A focused lab environment</p>
          </div>
          <div className="absolute bg-[var(--b\/palette\/pure-white,white)] h-[184px] left-[20px] rounded-[var(--b\/radius\/12,12px)] top-[344px] w-[312px]" data-node-id="386:1804" data-name="Availability legend">
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[272px]" data-node-id="386:1805">
              Workstation status
            </p>
            <div className="absolute left-[20px] size-[8px] top-[64px]" data-node-id="386:1806" data-name="Available indicator">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAvailableIndicator} />
            </div>
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[40px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[56px] w-[252px]" data-node-id="386:1807">
              Available
            </p>
            <div className="absolute left-[20px] size-[8px] top-[102px]" data-node-id="386:1808" data-name="Booked indicator">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookedIndicator} />
            </div>
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[40px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[94px] w-[252px]" data-node-id="386:1809">
              Booked
            </p>
            <div className="absolute left-[20px] size-[8px] top-[140px]" data-node-id="386:1810" data-name="Under Maintenance indicator">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnderMaintenanceIndicator} />
            </div>
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[40px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[132px] w-[252px]" data-node-id="386:1811">
              Under Maintenance
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:1812" data-name="Booking actions">
        <button className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" data-node-id="386:1813" data-name="Back">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I386:1813;70:894">
            ← Back
          </p>
        </button>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[528px] not-italic opacity-75 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[472px]" data-node-id="386:1814">
          PC-02 selected · Future-date prototype preset
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Continue" />
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:1816" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:1817">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:1818">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:1819">
        <p className="leading-[20px]">Sample Student / 1VE25CS075</p>
      </button>
      <button className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[48px] items-center left-[1040px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[316px] w-[320px]" data-node-id="466:10830" data-name="Choose from all inventory PCs">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I466:10830;70:894">
          Choose from all PCs
        </p>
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Eyebrow: Font(family: "Inter", style: Semi Bold, size: 11, weight: 600, lineHeight: 16, letterSpacing: 1.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / Booking / Label: Font(family: "Inter", style: Medium, size: 14, weight: 500, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Heading: Font(family: "DM Serif Display", style: Regular, size: 40, weight: 400, lineHeight: 48, letterSpacing: 0), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / H3: Font(family: "Manrope", style: SemiBold, size: 40, weight: 600, lineHeight: 48, letterSpacing: -0.5), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / Booking / Small: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 22, letterSpacing: 0), MELIORA / Booking / Section: Font(family: "DM Serif Display", style: Regular, size: 26, weight: 400, lineHeight: 34, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Navigation
**Node ID:** 70:1383

System B only. Retain existing route targets; do not change destination behavior when using this visual component.

## B/Workstation card
**Node ID:** 70:1167

System B only. 24 px padding, nested Status and Button instances, editable Title and Metadata.

## B/Status
**Node ID:** 70:1072

System B only. State owns the status label and icon; do not override their semantic meaning.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.