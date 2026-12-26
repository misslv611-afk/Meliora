const assetPathPrefix = "https://www.figma.com/api/mcp/asset/971beaaf-4970-41b9-ac55-61af2b406ce8";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBClockGlyph = `${assetPathPrefix}/7fcc2a23292926b8.svg`;
const imgSystemBChevronGlyph = `${assetPathPrefix}/dfb474d829a50c87.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgCompletedStep = `${assetPathPrefix}/16c764cfea43f6b7.svg`;
const imgCurrentStep = `${assetPathPrefix}/801bc9197fd393ac.svg`;
const imgUpcomingStep = `${assetPathPrefix}/3324a9df3af2f7c1.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Arrow" | "Clock" | "Chevron";
};

function BIcon({ className, glyph = "Arrow" }: BIconProps) {
  const isChevron = glyph === "Chevron";
  const isClock = glyph === "Clock";
  return (
    <div className={className || "relative size-[24px]"} id={isChevron ? "node-70_737" : isClock ? "node-70_726" : "node-70_719"}>
      {glyph === "Arrow" && (
        <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="70:720" data-name="System B Arrow glyph">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph} />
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

export default function Component03ManualProjectEntry() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] relative size-full" data-node-id="386:1691" data-name="03 · Manual project entry">
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-0 top-0 w-[1440px]" data-node-id="386:1692" data-name="Navigation background" />
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[88px] left-[56px] top-0 w-[976px]" data-node-id="386:1693" data-name="MELIORA navigation · Student Portal">
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Cormorant_Garamond:Light'] font-light leading-[0] left-[24px] text-[32px] text-[color:var(--b\/color\/heading,#20232a)] top-[22px] tracking-[0.5px] w-[220px]" data-node-id="I386:1693;70:1360">
          <p className="leading-[40px]">MELIORA</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[354px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[120px]" data-node-id="I386:1693;70:1361">
          <p className="leading-[20px]">Computers</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[508px] text-[14px] text-[color:var(--b\/color\/heading,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1693;70:1362">
          <p className="leading-[20px]">Student Portal</p>
        </a>
        <div className="absolute bg-[var(--b\/color\/heading,#20232a)] h-[2px] left-[508px] top-[66px] w-[132px]" data-node-id="I386:1693;70:1363" data-name="Active item rule" />
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[688px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[34px] w-[150px]" data-node-id="I386:1693;70:1364">
          <p className="leading-[20px]">Admin Portal</p>
        </a>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Manrope:SemiBold'] font-semibold leading-[0] left-[862px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[34px] w-[94px]" data-node-id="I386:1693;70:1365">
          <p className="leading-[20px]">Help ↗</p>
        </button>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[24px] top-[87px] w-[928px]" data-node-id="I386:1693;70:1366" data-name="Navigation divider" />
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] tracking-[1.5px] w-[250px]" data-node-id="386:1694">
        STUDENT WORKSPACE
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1040px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[112px] w-[320px] whitespace-pre-wrap" data-node-id="386:1695">{`AI Lab  /  New reservation`}</p>
      <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] h-[68px] left-[80px] rounded-[var(--b\/radius\/12,12px)] top-[152px] w-[1280px]" data-node-id="386:1696" data-name="Booking progress">
        <div className="absolute left-[24px] size-[28px] top-[20px]" data-node-id="386:1697" data-name="Completed step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[29px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1698">
          ✓
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[62px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1699">
          Your details
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[201px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1700" data-name="Step connector" />
        <div className="absolute left-[235px] size-[28px] top-[20px]" data-node-id="386:1701" data-name="Current step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCurrentStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[240px] not-italic text-[12px] text-[color:var(--b\/color\/inverse,white)] top-[25px] w-[20px]" data-node-id="386:1702">
          02
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[273px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1703">
          Project
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[412px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1704" data-name="Step connector" />
        <div className="absolute left-[446px] size-[28px] top-[20px]" data-node-id="386:1705" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[451px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1706">
          03
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[484px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1707">
          Workstation
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[623px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1708" data-name="Step connector" />
        <div className="absolute left-[657px] size-[28px] top-[20px]" data-node-id="386:1709" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[662px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1710">
          04
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[695px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1711">
          Schedule
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[834px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1712" data-name="Step connector" />
        <div className="absolute left-[868px] size-[28px] top-[20px]" data-node-id="386:1713" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[873px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1714">
          05
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[906px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1715">
          Review
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[1045px] opacity-18 top-[33px] w-[16px]" data-node-id="386:1716" data-name="Step connector" />
        <div className="absolute left-[1079px] size-[28px] top-[20px]" data-node-id="386:1717" data-name="Upcoming step">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpcomingStep} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1084px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[25px] w-[20px]" data-node-id="386:1718">
          06
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[1117px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[24px] w-[136px]" data-node-id="386:1719">
          Confirmed
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[16px] left-[80px] not-italic text-[11px] text-[color:var(--b\/color\/text,#20232a)] top-[256px] tracking-[1.5px] w-[450px]" data-node-id="386:1720">
        PREMIUM AI WORKSTATIONS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[48px] left-[80px] not-italic text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[280px] w-[1280px]" data-node-id="386:1721">
        Enter Your Project Details
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[80px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[338px] w-[1280px]" data-node-id="386:1722">
        Tell us what you’re building. We’ll help you find the space to create.
      </p>
      <div className="absolute h-[548px] left-[80px] top-[396px] w-[1280px]" data-node-id="386:1723" data-name="Booking content">
        <div className="absolute bg-[var(--b\/color\/background,white)] border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid h-[548px] left-0 rounded-[var(--b\/radius\/12,12px)] top-0 w-[832px]" data-node-id="386:1724" data-name="New project information">
          <p className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[34px] left-[31px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[27px] w-[768px]" data-node-id="386:1725">
            Project information
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[31px] not-italic opacity-70 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[71px] w-[768px]" data-node-id="386:1726">
            Every great session starts with a clear idea.
          </p>
          <button className="absolute block cursor-pointer h-[132px] left-[31px] top-[111px] w-[440px]" data-node-id="386:1727" data-name="Project Name">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I386:1727;70:911">
              Project Name *
            </p>
            <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I386:1727;70:912" data-name="Input surface" />
            <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I386:1727;70:913">
              Campus Vision AI
            </p>
            <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I386:1727;70:914">
              A short, memorable name for your project.
            </p>
          </button>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[503px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[111px] w-[296px]" data-node-id="386:1728">
            Project category
          </p>
          <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block border border-[var(--b\/palette\/soft-lavender,#d9cbef)] border-solid cursor-pointer h-[64px] left-[503px] rounded-[var(--b\/radius\/12,12px)] top-[143px] w-[296px]" data-node-id="386:1729" data-name="Project category selector">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[15px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[19px] w-[240px]" data-node-id="386:1730">
              Computer Vision
            </p>
            <BIcon className="absolute left-[255px] size-[24px] top-[19px]" glyph="Chevron" />
          </button>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[20px] left-[31px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[263px] w-[768px]" data-node-id="386:1732">
            Project Description *
          </p>
          <button className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] block cursor-pointer h-[92px] left-[31px] rounded-[var(--b\/radius\/12,12px)] top-[295px] w-[768px]" data-node-id="386:1733" data-name="Project description">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[16px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[16px] w-[736px]" data-node-id="386:1734">
              Train and evaluate the campus navigation model on our image dataset.
            </p>
          </button>
          <button className="absolute block cursor-pointer h-[132px] left-[31px] top-[407px] w-[440px]" data-node-id="386:1735" data-name="Project Deadline">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-0 w-[440px]" data-node-id="I386:1735;70:911">
              Project Deadline *
            </p>
            <div className="absolute bg-[var(--b\/color\/surface,#f4f5f7)] border border-[var(--b\/color\/border,#20232a)] border-solid h-[var(--b\/control\/56,56px)] left-0 rounded-[var(--b\/radius\/8,8px)] top-[28px] w-[440px]" data-node-id="I386:1735;70:912" data-name="Input surface" />
            <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[16px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[408px]" data-node-id="I386:1735;70:913">
              18 Dec 2026
            </p>
            <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[99px] tracking-[0.5px] w-[440px]" data-node-id="I386:1735;70:914">
              Choose a future date for your project.
            </p>
          </button>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[503px] not-italic opacity-65 text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[407px] w-[296px]" data-node-id="386:1736">
            Click a field to edit its value
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[503px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[463px] w-[296px]" data-node-id="386:1737">
            Review your project details before continuing.
          </p>
        </div>
        <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[548px] left-[864px] rounded-[var(--b\/radius\/12,12px)] top-0 w-[416px]" data-node-id="386:1738" data-name="Project deadline guidance">
          <BIcon className="absolute left-[32px] size-[24px] top-[32px]" glyph="Clock" />
          <div className="[word-break:break-word] absolute font-['DM_Serif_Display:Regular'] leading-[0] left-[32px] not-italic text-[26px] text-[color:var(--b\/color\/text,#20232a)] top-[80px] w-[352px]" data-node-id="386:1740">
            <p className="leading-[34px] mb-0">A little context.</p>
            <p className="leading-[34px]">A better booking.</p>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[32px] not-italic text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[180px] w-[352px]" data-node-id="386:1741">
            Your project deadline helps determine booking priority.
          </p>
          <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[22px] left-[32px] not-italic opacity-75 text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[252px] w-[352px]" data-node-id="386:1742">
            Add an accurate deadline so available lab time can be allocated fairly when demand is high.
          </p>
          <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/pure-white,white)] h-[164px] left-[24px] not-italic rounded-[var(--b\/radius\/12,12px)] text-[color:var(--b\/color\/text,#20232a)] top-[356px] w-[368px]" data-node-id="386:1743" data-name="Instant confirmation note">
            <p className="absolute font-['Inter:Medium'] font-medium leading-[20px] left-[20px] text-[14px] top-[20px] w-[328px]" data-node-id="386:1744">
              No waiting for a decision.
            </p>
            <div className="absolute font-['Inter:Regular'] font-normal leading-[0] left-[20px] opacity-75 text-[14px] top-[56px] w-[328px]" data-node-id="386:1745">
              <p className="leading-[22px] mb-0">Choose a sample slot and confirm.</p>
              <p className="leading-[22px]">No real reservation is created.</p>
            </div>
            <p className="absolute font-['Inter:Regular'] font-normal leading-[18px] left-[20px] opacity-70 text-[12px] top-[124px] w-[328px]" data-node-id="386:1746">
              Project choices are retained within this prototype.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[56px] left-[80px] top-[968px] w-[1280px]" data-node-id="386:1747" data-name="Booking actions">
        <a className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-0 px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" data-node-id="386:1748" data-name="Back">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I386:1748;70:894">
            ← Back
          </p>
        </a>
        <BButton className="absolute bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[1024px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-0 w-[256px]" label="Continue" />
      </div>
      <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[80px] opacity-10 top-[1032px] w-[1280px]" data-node-id="386:1750" data-name="Footer divider" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[80px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[650px] whitespace-pre-wrap" data-node-id="386:1751">{`MELIORA  /  Built for your next breakthrough.`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[18px] left-[1030px] not-italic text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1048px] w-[330px]" data-node-id="386:1752">
        Native prototype · No real booking created
      </p>
      <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Inter:Medium'] font-medium h-[44px] justify-center leading-[0] left-[1140px] not-italic text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[44px] w-[220px]" data-node-id="386:1753">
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
These styles are contained in the design: MELIORA / System B / Navigation brand: Font(family: "Cormorant Garamond", style: Light, size: 32, weight: 300, lineHeight: 40, letterSpacing: 0.5), MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Eyebrow: Font(family: "Inter", style: Semi Bold, size: 11, weight: 600, lineHeight: 16, letterSpacing: 1.5), MELIORA / Booking / Caption: Font(family: "Inter", style: Regular, size: 12, weight: 400, lineHeight: 18, letterSpacing: 0), MELIORA / Booking / Label: Font(family: "Inter", style: Medium, size: 14, weight: 500, lineHeight: 20, letterSpacing: 0), MELIORA / Booking / Heading: Font(family: "DM Serif Display", style: Regular, size: 40, weight: 400, lineHeight: 48, letterSpacing: 0), MELIORA / Booking / Body: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / Booking / Section: Font(family: "DM Serif Display", style: Regular, size: 26, weight: 400, lineHeight: 34, letterSpacing: 0), MELIORA / Booking / Small: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 22, letterSpacing: 0), MELIORA / System B / Body: Font(family: "Manrope", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), MELIORA / System B / Caption: Font(family: "Roboto Mono", style: Light, size: 12, weight: 300, lineHeight: 18, letterSpacing: 0.5).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Navigation
**Node ID:** 70:1383

System B only. Retain existing route targets; do not change destination behavior when using this visual component.

## B/Input
**Node ID:** 70:930

System B only. Default, Focus, Error, Disabled. Label + Value text properties.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.