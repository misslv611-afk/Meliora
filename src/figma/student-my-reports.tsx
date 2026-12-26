const assetPathPrefix = "https://www.figma.com/api/mcp/asset/9a86c419-1b87-4eea-bb36-1dd5dfdc6dcd";
const imgSystemBMonitorGlyph = `${assetPathPrefix}/4f973c7338905c8b.svg`;
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgStudentDetailsIcon = `${assetPathPrefix}/ef617e82bbe6d766.svg`;

type BIconProps = {
  className?: string;
  glyph?: "Monitor" | "Arrow";
};

function BIcon({ className, glyph = "Monitor" }: BIconProps) {
  const isArrow = glyph === "Arrow";
  return (
    <div className={className || "relative size-[24px]"} id={isArrow ? "node-70_719" : "node-70_715"}>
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

export default function StudentMyReports() {
  return (
    <div className="bg-[var(--b\/palette\/pure-white,white)] relative size-full" data-node-id="542:2795" data-name="Student / My Reports">
      <div className="absolute h-[88px] left-0 top-0 w-[1440px]" data-node-id="542:3026" data-name="Navigation">
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[40px] left-[72px] text-[32px] text-[color:var(--a\/color\/action,#750a1a)] top-[23px] tracking-[0.5px] w-[180px]" data-node-id="542:3027">
          MELIORA
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[87px] w-[1296px]" data-node-id="542:3028" data-name="Navigation rule" />
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['SirinStencil:Regular'] h-[44px] justify-center leading-[0] left-[330px] not-italic text-[20px] text-[color:var(--a\/color\/action,#750a1a)] top-[44px] w-[134px]" data-node-id="542:3029">
          <p className="leading-[1.45]">Overview</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Sunshiney:Regular'] h-[44px] justify-center leading-[0] left-[488px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[107px]" data-node-id="542:3030">
          <p className="leading-[1.45]">Book a PC</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['ZCOOL_KuaiLe:Regular'] h-[44px] justify-center leading-[0] left-[619px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[149px]" data-node-id="542:3031">
          <p className="leading-[1.45]">My Bookings</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Supermercado:Regular'] h-[44px] justify-center leading-[0] left-[792px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[245px]" data-node-id="542:3032">
          <p className="leading-[1.45]">Live PC Availability</p>
        </a>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Spirax:Regular'] h-[44px] justify-center leading-[0] left-[1061px] not-italic text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[173px]" data-node-id="542:3033">
          <p className="leading-[1.45]">{`Help & Support`}</p>
        </button>
        <div className="absolute bg-[var(--a\/color\/maintenance,#750a1a)] h-[2px] left-[330px] top-[63px] w-[72px]" data-node-id="542:3034" data-name="Current page indicator" />
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Vast_Shadow:Regular'] h-[44px] justify-center leading-[0] left-[1240px] not-italic text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[96px]" data-node-id="542:3035">
          <p className="leading-[1.45]">Student details</p>
        </button>
        <div className="absolute left-[1344px] size-[24px] top-[32px]" data-node-id="542:3036" data-name="Student details icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStudentDetailsIcon} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] tracking-[0.5px] w-[900px]" data-node-id="542:3039">
        STUDENT SUPPORT / MELIORA
      </p>
      <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[72px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[158px] tracking-[-0.5px] w-[1100px]" data-node-id="542:3040">
        My Reports
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[72px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[238px] w-[1220px]" data-node-id="542:3041">
        Follow your reports, read admin responses and see what has been resolved.
      </p>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[72px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[220px]" data-node-id="542:3042">
        <p className="leading-[20px]">← Dashboard</p>
      </a>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[360px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[260px]" data-node-id="542:3044">
        <p className="leading-[20px]">Submit a Report</p>
      </a>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[672px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[292px] w-[240px]" data-node-id="542:3046">
        My Reports
      </p>
      <div className="absolute bg-[var(--b\/palette\/deep-charcoal,#20232a)] h-[2px] left-[672px] top-[322px] w-[102px]" data-node-id="542:3047" data-name="Current report tab" />
      <div className="absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[72px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[360px] w-[312px]" data-node-id="542:3917" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:3917;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3917;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:3917;252:270">
          5
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3917;252:271">
          Total Reports
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[400px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[360px] w-[312px]" data-node-id="542:3926" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:3926;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3926;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:3926;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3926;252:271">
          Pending Reports
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[728px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[360px] w-[312px]" data-node-id="542:3935" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:3935;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3935;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:3935;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3935;252:271">
          In Progress
        </p>
      </div>
      <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] content-stretch flex flex-col gap-[var(--b\/space\/8,8px)] h-[156px] items-start left-[1056px] px-[var(--b\/space\/24,24px)] py-[var(--b\/space\/20,20px)] rounded-[var(--b\/radius\/12,12px)] top-[360px] w-[312px]" data-node-id="542:3944" data-name="MELIORA Admin / Statistic card">
        <div className="content-stretch flex gap-[var(--b\/space\/12,12px)] items-center overflow-clip relative shrink-0" data-node-id="I542:3944;252:264" data-name="Indicator">
          <BIcon className="relative shrink-0 size-[24px]" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[18px] not-italic relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3944;252:269">
            Your complaint overview
          </p>
        </div>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] whitespace-nowrap" data-node-id="I542:3944;252:270">
          1
        </p>
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] whitespace-nowrap" data-node-id="I542:3944;252:271">
          Resolved Reports
        </p>
      </div>
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[72px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[550px] w-[520px]" label="Search reports" />
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[616px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[550px] w-[312px]" label="Filter by status" />
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[952px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[550px] w-[416px]" label="Clear filters" />
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[622px] tracking-[0.5px] w-[520px]" data-node-id="542:4014">
        Search report ID or title
      </p>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[616px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[622px] tracking-[0.5px] w-[600px]" data-node-id="542:4015">
        All statuses
      </p>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] font-['Roboto_Mono:Light'] font-light h-[48px] leading-[18px] left-[72px] overflow-clip text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[668px] tracking-[0.5px] w-[1296px]" data-node-id="542:4016" data-name="Report table headings">
        <p className="absolute left-[12px] top-[16px] w-[141px]" data-node-id="542:4017">
          REPORT ID
        </p>
        <p className="absolute left-[177px] top-[16px] w-[266px]" data-node-id="542:4018">
          COMPLAINT TITLE
        </p>
        <p className="absolute left-[467px] top-[16px] w-[110px]" data-node-id="542:4019">
          SUBMITTED
        </p>
        <p className="absolute left-[601px] top-[16px] w-[206px]" data-node-id="542:4020">
          CATEGORY
        </p>
        <p className="absolute left-[831px] top-[16px] w-[71px]" data-node-id="542:4021">
          PRIORITY
        </p>
        <p className="absolute left-[926px] top-[16px] w-[151px]" data-node-id="542:4022">
          STATUS
        </p>
        <p className="absolute left-[1142px] top-[16px] w-[118px]" data-node-id="542:4023">
          ACTION
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[var(--b\/radius\/0,0px)] items-start left-[72px] overflow-clip top-[716px] w-[1296px]" data-node-id="542:4024" data-name="Your reports">
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1296px]" data-node-id="542:4025" data-name="RPT-261123-049">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[153px]" data-node-id="542:4026">
            RPT-261123-049
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[177px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[266px]" data-node-id="542:4027">
            PC 01 keyboard not responding
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[467px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[110px]" data-node-id="542:4028">
            23 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[601px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[206px]" data-node-id="542:4029">
            Hardware issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[831px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[83px]" data-node-id="542:4030">
            High
          </p>
          <div className="absolute bg-[var(--statuscolor,#f2c8d5)] h-[32px] left-[926px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[154px]" data-node-id="542:4031" data-name="Pending">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[130px]" data-node-id="542:4032">
              Pending
            </p>
          </div>
          <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1142px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[30px] w-[142px]" data-node-id="542:4033">
            <p className="leading-[20px]">View Details ↗</p>
          </a>
        </div>
        <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[104px] overflow-clip relative shrink-0 w-[1296px]" data-node-id="542:4035" data-name="RPT-261122-048">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[153px]" data-node-id="542:4036">
            RPT-261122-048
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[177px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[266px]" data-node-id="542:4037">
            AI tool will not launch
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[467px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[110px]" data-node-id="542:4038">
            22 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[601px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[206px]" data-node-id="542:4039">
            Software / AI tool issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[831px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[83px]" data-node-id="542:4040">
            Medium
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[926px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[154px]" data-node-id="542:4041" data-name="Under Review">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[130px]" data-node-id="542:4042">
              Under Review
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1142px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[142px]" data-node-id="542:4043">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1296px]" data-node-id="542:4064" data-name="RPT-261121-047">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[153px]" data-node-id="542:4065">
            RPT-261121-047
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[177px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[266px]" data-node-id="542:4066">
            Booking QR not recognized
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[467px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[110px]" data-node-id="542:4067">
            21 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[601px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[206px]" data-node-id="542:4068">
            QR scanning issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[831px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[83px]" data-node-id="542:4069">
            High
          </p>
          <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[32px] left-[926px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[154px]" data-node-id="542:4070" data-name="In Progress">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[130px]" data-node-id="542:4071">
              In Progress
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1142px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[142px]" data-node-id="542:4072">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[104px] overflow-clip relative shrink-0 w-[1296px]" data-node-id="542:4093" data-name="RPT-261120-046">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[153px]" data-node-id="542:4094">
            RPT-261120-046
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[177px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[266px]" data-node-id="542:4095">
            Booking time shown incorrectly
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[467px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[110px]" data-node-id="542:4096">
            20 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[601px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[206px]" data-node-id="542:4097">
            Booking issue
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[831px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[83px]" data-node-id="542:4098">
            Low
          </p>
          <div className="absolute bg-[var(--b\/palette\/icy-blue,#c5e2f5)] h-[32px] left-[926px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[154px]" data-node-id="542:4099" data-name="Resolved">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[130px]" data-node-id="542:4100">
              Resolved
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1142px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[142px]" data-node-id="542:4101">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
        <div className="bg-[var(--b\/palette\/pure-white,white)] h-[104px] overflow-clip relative shrink-0 w-[1296px]" data-node-id="542:4122" data-name="RPT-261119-045">
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[12px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[153px]" data-node-id="542:4123">
            RPT-261119-045
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[177px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[266px]" data-node-id="542:4124">
            Request for extended lab hours
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[467px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] tracking-[0.5px] w-[110px]" data-node-id="542:4125">
            19 Nov 2026
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[601px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[16px] w-[206px]" data-node-id="542:4126">
            Lab facilities
          </p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[831px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[18px] w-[83px]" data-node-id="542:4127">
            Low
          </p>
          <div className="absolute bg-[var(--b\/palette\/pale-coral,#f1b9b5)] h-[32px] left-[926px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[16px] w-[154px]" data-node-id="542:4128" data-name="Rejected">
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[130px]" data-node-id="542:4129">
              Rejected
            </p>
          </div>
          <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[1142px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[30px] w-[142px]" data-node-id="542:4130">
            <p className="leading-[20px]">View Details ↗</p>
          </button>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1280px] tracking-[0.5px] w-[1296px]" data-node-id="542:4151">
        Showing example reports for Sample Student · 1VE25CS075. Select View Details for responses and resolution notes.
      </p>
    </div>
  );
}
