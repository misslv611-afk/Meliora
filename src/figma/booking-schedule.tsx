const assetPathPrefix = "https://www.figma.com/api/mcp/asset/4d5623bc-22bf-4382-9e66-bed8ccf27e71";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgCompletedStep = `${assetPathPrefix}/16c764cfea43f6b7.svg`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgUpcomingStep = `${assetPathPrefix}/3324a9df3af2f7c1.svg`;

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

export default function Component05DateTimeScheduling() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:1820" data-name="05 · Date & time scheduling">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:1821" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:1822" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:1822;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:1822;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1822;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:1822;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1822;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:1822;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:1822;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:1823">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:1824">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:1825" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:1826" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1827">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1828">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1829" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:1830" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1831">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1832">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1833" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:1834" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1835">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1836">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1837" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:1838" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:1839">
          04
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1840">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1841" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:1842" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1843">
          05
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1844">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1845" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:1846" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1847">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1848">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:1849">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:1850">
        Schedule Your AI PC Session
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:1851">
        Choose an available date, time and duration for your session.
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:1852" data-name="Booking content">
        <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[548px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[416px]" data-node-id="386:1853" data-name="Choose a session date">
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[28px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[360px]" data-node-id="386:1854">
            Session date
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[28px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[84px] w-[270px]" data-node-id="386:1855">
            November 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[37px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1858">
            M
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[87px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1859">
            T
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[137px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1860">
            W
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[187px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1861">
            T
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[237px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1862">
            F
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[287px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1863">
            S
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[337px] not-italic opacity-60 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[130px] w-[30px]" data-node-id="386:1864">
            S
          </p>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[328px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[162px]" data-node-id="386:1865" data-name="1 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1866">
              1
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[28px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1867" data-name="2 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1868">
              2
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[78px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1869" data-name="3 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1870">
              3
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[128px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1871" data-name="4 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1872">
              4
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[178px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1873" data-name="5 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1874">
              5
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[228px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1875" data-name="6 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1876">
              6
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[278px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1877" data-name="7 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1878">
              7
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[328px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[206px]" data-node-id="386:1879" data-name="8 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1880">
              8
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[28px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1881" data-name="9 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1882">
              9
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[78px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1883" data-name="10 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1884">
              10
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[128px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1885" data-name="11 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1886">
              11
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[178px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1887" data-name="12 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1888">
              12
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[228px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1889" data-name="13 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1890">
              13
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[278px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1891" data-name="14 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1892">
              14
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[328px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[250px]" data-node-id="386:1893" data-name="15 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1894">
              15
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[28px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1895" data-name="16 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1896">
              16
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[78px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1897" data-name="17 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1898">
              17
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[128px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1899" data-name="18 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1900">
              18
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[178px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1901" data-name="19 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1902">
              19
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[228px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1903" data-name="20 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1904">
              20
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[278px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1905" data-name="21 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1906">
              21
            </p>
          </div>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] left-[328px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[294px]" data-node-id="386:1907" data-name="22 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] not-italic opacity-30 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[10px] w-[40px]" data-node-id="386:1908">
              22
            </p>
          </div>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[28px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1909" data-name="Selected date · 23 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[9px] w-[40px]" data-node-id="386:1910">
              23
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[78px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1911" data-name="24 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1912">
              24
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[128px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1913" data-name="25 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1914">
              25
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[178px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1915" data-name="26 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1916">
              26
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[228px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1917" data-name="27 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1918">
              27
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[278px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1919" data-name="28 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1920">
              28
            </p>
          </button>
          <button className="absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[328px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[338px]" data-node-id="386:1921" data-name="29 November">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1922">
              29
            </p>
          </button>
          <button className="[word-break:break-word] absolute block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer left-[28px] rounded-[var(--b\/radius\/8,8px)] size-[40px] top-[382px]" data-node-id="386:1923" data-name="30 November">
            <p className="-translate-x-1/2 absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-center top-[9px] w-[40px]" data-node-id="386:1924">
              30
            </p>
            <p className="absolute font-['Manrope:Regular'] font-normal leading-[normal] left-[29px] text-[9px] text-black text-left top-0 whitespace-nowrap" data-node-id="466:10499">
              ✓
            </p>
          </button>
          <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[108px] left-[24px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[416px] w-[368px]" data-node-id="386:1925" data-name="Selected session date">
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[20px] text-[11px] top-[16px] tracking-[1.5px] w-[328px]" data-node-id="386:1926">
              30 Nov 2026
            </p>
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] text-[14px] top-[44px] w-[328px]" data-node-id="386:1927">
              PC-02
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[20px] opacity-75 text-[12px] top-[76px] w-[328px]" data-node-id="386:1928">
              Lab hours 08:00–20:00 · IST
            </p>
          </div>
        </div>
        <div className="absolute h-[548px] left-[448px] top-0 w-[832px]" data-node-id="386:1929" data-name="Available session options">
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-0 not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-0 w-[500px]" data-node-id="386:1930">
            Available time slots
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[552px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[8px] w-[280px]" data-node-id="386:1931">
            All times in IST (UTC+05:30)
          </p>
          <button className="[word-break:break-word] absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[72px] left-0 not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[52px] w-[400px]" data-node-id="386:1932" data-name="09:00–11:00 · Booked · Not selectable">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] opacity-50 text-[14px] top-[9px] w-[360px]" data-node-id="386:1933">
              08:00–10:00
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[19px] opacity-50 text-[12px] top-[39px] w-[360px]" data-node-id="386:1934">
              Booked · Not selectable
            </p>
          </button>
          <button className="[word-break:break-word] absolute bg-[var(--b\/color\/background,white)] block border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[72px] left-[432px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[52px] w-[400px]" data-node-id="386:1935" data-name="Available start time 13:00">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] text-[14px] top-[9px] w-[360px]" data-node-id="386:1936">
              13:00 start
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[19px] opacity-75 text-[12px] top-[39px] w-[360px]" data-node-id="386:1937">
              ✓ Selected
            </p>
          </button>
          <button className="[word-break:break-word] absolute bg-[var(--b\/color\/background,white)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[72px] left-0 not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[140px] w-[400px]" data-node-id="386:1938" data-name="Available start time 10:00">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] text-[14px] top-[9px] w-[360px]" data-node-id="386:1939">
              10:00 start
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[19px] opacity-75 text-[12px] top-[39px] w-[360px]" data-node-id="386:1940">
              Available
            </p>
          </button>
          <button className="[word-break:break-word] absolute bg-[var(--b\/color\/background,white)] block border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[72px] left-[432px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] text-left top-[140px] w-[400px]" data-node-id="386:1941" data-name="Available start time 14:00">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[19px] text-[14px] top-[9px] w-[360px]" data-node-id="386:1942">
              14:00 start
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[19px] opacity-75 text-[12px] top-[39px] w-[360px]" data-node-id="386:1943">
              Available
            </p>
          </button>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-0 not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[244px] w-[400px]" data-node-id="386:1944">
            Session duration
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[432px] not-italic opacity-70 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[244px] w-[400px]" data-node-id="386:1945">
            Maximum 2 hours per session
          </p>
          <button className="absolute bg-[var(--b\/color\/surface,white)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[44px] left-0 rounded-[var(--b\/radius\/12,12px)] top-[276px] w-[136px]" data-node-id="386:1946" data-name="1 hour">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[15px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-left top-[11px] w-[104px]" data-node-id="386:1947">
              1 hour ✓
            </p>
          </button>
          <button className="absolute bg-[var(--b\/color\/surface,white)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[44px] left-[152px] rounded-[var(--b\/radius\/12,12px)] top-[276px] w-[136px]" data-node-id="386:1948" data-name="1.5 hours">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[15px] not-italic text-[14px] text-[color:var(--b\/color\/text,black)] text-left top-[11px] w-[104px]" data-node-id="386:1949">
              1.5 hours
            </p>
          </button>
          <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/color\/border,#20232a)] border-solid cursor-pointer h-[44px] left-[304px] rounded-[var(--b\/radius\/12,12px)] top-[276px] w-[196px]" data-node-id="386:1950" data-name="2 hours · Selected">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[15px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[11px] w-[164px]" data-node-id="386:1951">
              2 hours
            </p>
          </button>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-0 not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[344px] w-[832px]" data-node-id="386:1952">
            Session purpose *
          </p>
          <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block cursor-pointer h-[80px] left-0 rounded-[var(--b\/radius\/12,12px)] top-[376px] w-[832px]" data-node-id="386:1953" data-name="Session purpose">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[16px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[16px] w-[800px]" data-node-id="386:1954">
              A personal learning assistant powered by language models.
            </p>
          </button>
          <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[72px] left-0 not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[476px] w-[832px]" data-node-id="386:1955" data-name="Booking eligibility and overlap validation">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] text-[14px] top-[12px] w-[792px]" data-node-id="386:1956">
              30 Nov 2026 / 13:00–14:00 IST / 1 hour
            </p>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[20px] opacity-80 text-[12px] top-[42px] w-[792px]" data-node-id="386:1957">
              Prototype presets only. No live availability check or real reservation is made.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:1958" data-name="Booking actions">
        <a className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" data-node-id="386:1959" data-name="Back">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I386:1959;70:894">
            ← Back
          </p>
        </a>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[560px] not-italic opacity-70 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[440px]" data-node-id="386:1960">
          30 Nov 2026 / 13:00–14:00 IST / 1 hour
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Continue" />
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:1962" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:1963">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:1964">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:1965">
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

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.