const assetPathPrefix = "https://www.figma.com/api/mcp/asset/a6cad5b3-57d1-4a30-b84a-7ede0d5ae65a";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgMelioraPremiumAiWorkstation = `${assetPathPrefix}/32780487c5d601b2.png`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgUpcomingStep = `${assetPathPrefix}/3324a9df3af2f7c1.svg`;
const imgSelectedRadioIndicator = `${assetPathPrefix}/f0c134f2ff3b3b1a.svg`;
const imgSelectedRadioDot = `${assetPathPrefix}/ea80c978ba76c36c.svg`;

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

export default function Component01StudentDetails() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:1561" data-name="01 · Student details">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:1562" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:1563" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:1563;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:1563;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1563;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:1563;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1563;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:1563;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:1563;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:1564">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:1565">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:1566" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:1567" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:1568">
          01
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1569">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1570" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:1571" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1572">
          02
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1573">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1574" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:1575" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1576">
          03
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1577">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1578" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:1579" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1580">
          04
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1581">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1582" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:1583" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1584">
          05
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1585">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1586" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:1587" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1588">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1589">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:1590">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:1591">
        Book a Premium AI PC
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:1592">
        Complete your details to begin your workstation booking.
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:1593" data-name="Booking content">
        <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[548px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[280px]" data-node-id="386:1594" data-name="A space for your next idea">
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[32px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[32px] tracking-[1.5px] w-[216px]" data-node-id="386:1595">
            THINK BIG. BUILD BETTER.
          </p>
          <div className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[0] left-[32px] not-italic text-[32px] text-[color:var(--b\/color\/text,#20232a)] top-[68px] w-[216px]" data-node-id="386:1596">
            <p className="leading-[40px] mb-0">Power for</p>
            <p className="leading-[40px] mb-0">your next</p>
            <p className="leading-[40px]">breakthrough.</p>
          </div>
          <div className="absolute h-[180px] left-[24px] rounded-[var(--b\/radius\/12,12px)] top-[216px] w-[232px]" data-node-id="386:1597" data-name="MELIORA premium AI workstation">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--b\/radius\/12,12px)] size-full" src={imgMelioraPremiumAiWorkstation} />
          </div>
          <div className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[0] left-[32px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[418px] w-[216px]" data-node-id="386:1598">
            <p className="leading-[20px] mb-0">Your ideas.</p>
            <p className="leading-[20px]">A dedicated AI workspace.</p>
          </div>
          <div className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[0] left-[32px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[480px] w-[216px]" data-node-id="386:1599">
            <p className="leading-[22px] mb-0">Create, train and explore.</p>
            <p className="leading-[22px]">We’ll take care of the space.</p>
          </div>
        </div>
        <div className="absolute bg-[var(--b\/color\/background,white)] border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid drop-shadow-[0px_12px_16px_#261f400d] h-[548px] left-[304px] rounded-[var(--b\/radius\/12,12px)] top-0 w-[976px]" data-node-id="386:1600" data-name="Student & project information">
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[31px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[27px] w-[696px]" data-node-id="386:1601">{`Student & project information`}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[31px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[71px] w-[696px]" data-node-id="386:1602">
            Tell us who you are and what you’re building.
          </p>
          <button className="absolute block cursor-pointer h-[132px] left-[31px] top-[115px] w-[440px]" data-node-id="386:1603" data-name="Student Name *">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I386:1603;70:911">
              Student Name *
            </p>
            <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I386:1603;70:912" data-name="Input surface" />
            <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I386:1603;70:913">
              Sample Student
            </p>
            <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I386:1603;70:914">
              Use your name as per college records.
            </p>
          </button>
          <button className="absolute block cursor-pointer h-[132px] left-[503px] top-[115px] w-[440px]" data-node-id="386:1604" data-name="USN / Student ID *">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I386:1604;70:911">
              USN / Student ID *
            </p>
            <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I386:1604;70:912" data-name="Input surface" />
            <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I386:1604;70:913">
              1VE25CS075
            </p>
            <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I386:1604;70:914">
              Example: 1VE25CS075
            </p>
          </button>
          <button className="absolute block cursor-pointer h-[132px] left-[31px] top-[243px] w-[440px]" data-node-id="386:1605" data-name="Department">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I386:1605;70:911">
              Department
            </p>
            <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I386:1605;70:912" data-name="Input surface" />
            <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I386:1605;70:913">{`Computer Science & Engineering`}</p>
            <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I386:1605;70:914">
              Optional · Helps us tailor your experience.
            </p>
          </button>
          <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[28px] left-[31px] rounded-[var(--b\/radius\/12,12px)] top-[507px] w-[912px]" data-node-id="386:1606" data-name="Student details validation">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[20px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[3px] w-[656px]" data-node-id="386:1607">
              Individual
            </p>
          </div>
          <div className="absolute h-[80px] left-[31px] top-[387px] w-[912px]" data-node-id="386:1608" data-name="Project type">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-0 w-[912px]" data-node-id="386:1609">
              Project Booking Type *
            </p>
            <button className="absolute bg-[var(--individualprojectsurface,#d9cbef)] block border-[length:var(--b\/border\/1,1px)] border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[var(--b\/control\/48,48px)] left-0 overflow-clip rounded-[var(--b\/radius\/8,8px)] top-[32px] w-[440px]" data-node-id="386:1610" data-name="Individual project · Selected">
              <div className="absolute left-[15px] size-[16px] top-[15px]" data-node-id="386:1611" data-name="Selected radio indicator">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSelectedRadioIndicator} />
              </div>
              <div className="absolute left-[19px] size-[8px] top-[19px]" data-node-id="386:1612" data-name="Selected radio dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSelectedRadioDot} />
              </div>
              <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[43px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[13px] w-[380px] whitespace-pre-wrap" data-node-id="386:1613">{`Individual  booking`}</p>
            </button>
            <button className="absolute bg-[var(--groupprojectsurface,#f4f5f7)] block border-[length:var(--b\/border\/1,1px)] border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[var(--b\/control\/48,48px)] left-[472px] overflow-clip rounded-[var(--b\/radius\/8,8px)] top-[32px] w-[440px]" data-node-id="386:1614" data-name="Group project · Unselected">
              <div className="absolute left-[15px] size-[16px] top-[15px]" data-node-id="386:1615" data-name="Unselected radio indicator">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSelectedRadioIndicator} />
              </div>
              <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[43px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[13px] w-[380px]" data-node-id="386:1616">
                Group booking
              </p>
            </button>
          </div>
          <button className="absolute block cursor-pointer left-[435px] overflow-clip rounded-[var(--b\/radius\/2,2px)] size-[32px] top-[155px]" data-node-id="688:4958" data-name="Clear student name only">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[28px] left-[16px] text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[2px] w-[32px]" data-node-id="688:4959">
              ×
            </p>
          </button>
          <button className="absolute block cursor-pointer left-[907px] overflow-clip rounded-[var(--b\/radius\/2,2px)] size-[32px] top-[155px]" data-node-id="688:4963" data-name="Clear USN only">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[28px] left-[16px] text-[18px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[2px] w-[32px]" data-node-id="688:4964">
              ×
            </p>
          </button>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:1617" data-name="Booking actions">
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[280px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[700px]" data-node-id="386:1618">
          Your information is used only for lab reservations.
        </p>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Continue" />
        <a className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" data-node-id="457:896" data-name="Back to Student Dashboard">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I457:896;70:894">
            ← Back
          </p>
        </a>
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:1620" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:1621">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:1622">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:1623">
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Eyebrow: Font(family: "Inter", style: Semi Bold, size: 11, weight: 600, lineHeight: 16, letterSpacing: 1.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / Booking / Label: Font(family: "Inter", style: Medium, size: 14, weight: 500, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Heading: Font(family: "DM Serif Display", style: Regular, size: 40, weight: 400, lineHeight: 48, letterSpacing: 0), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / Booking / Editorial: Font(family: "DM Serif Display", style: Regular, size: 32, weight: 400, lineHeight: 40, letterSpacing: 0), MELIORA / Booking / Small: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 22, letterSpacing: 0), MELIORA / Booking / Section: Font(family: "DM Serif Display", style: Regular, size: 26, weight: 400, lineHeight: 34, letterSpacing: 0), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5), MELIORA / System B / Body large: Font(family: "Manrope", style: Regular, size: 18, weight: 400, lineHeight: 28, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Navigation
**Node ID:** 70:1383

System B only. Retain existing route targets; do not change destination behavior when using this visual component.

## B/Input
**Node ID:** 70:930

System B only. Default, Focus, Error, Disabled. Label + Value text properties.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.