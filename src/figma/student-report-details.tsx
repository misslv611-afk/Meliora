const assetPathPrefix = "https://www.figma.com/api/mcp/asset/9d079946-a7a1-4df0-be05-f5141d8d7119";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgStudentDetailsIcon = `${assetPathPrefix}/ef617e82bbe6d766.svg`;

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
      <BIcon className="relative shrink-0 size-[24px]" />
    </div>
  );
}

export default function StudentReportDetails() {
  return (
    <div className="bg-[var(--b\/palette\/pure-white,white)] relative size-full" data-node-id="542:2796" data-name="Student / Report details">
      <div className="absolute h-[88px] left-0 top-0 w-[1440px]" data-node-id="542:3048" data-name="Navigation">
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[40px] left-[72px] text-[32px] text-[color:var(--a\/color\/action,#750a1a)] top-[23px] tracking-[0.5px] w-[180px]" data-node-id="542:3049">
          MELIORA
        </p>
        <div className="absolute bg-[var(--b\/color\/border,#20232a)] h-px left-[72px] top-[87px] w-[1296px]" data-node-id="542:3050" data-name="Navigation rule" />
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['SirinStencil:Regular'] h-[44px] justify-center leading-[0] left-[330px] not-italic text-[20px] text-[color:var(--a\/color\/action,#750a1a)] top-[44px] w-[134px]" data-node-id="542:3051">
          <p className="leading-[1.45]">Overview</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Sunshiney:Regular'] h-[44px] justify-center leading-[0] left-[488px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[107px]" data-node-id="542:3052">
          <p className="leading-[1.45]">Book a PC</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['ZCOOL_KuaiLe:Regular'] h-[44px] justify-center leading-[0] left-[619px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[149px]" data-node-id="542:3053">
          <p className="leading-[1.45]">My Bookings</p>
        </a>
        <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Supermercado:Regular'] h-[44px] justify-center leading-[0] left-[792px] not-italic text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] top-[44px] w-[245px]" data-node-id="542:3054">
          <p className="leading-[1.45]">Live PC Availability</p>
        </a>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Spirax:Regular'] h-[44px] justify-center leading-[0] left-[1061px] not-italic text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[173px]" data-node-id="542:3055">
          <p className="leading-[1.45]">{`Help & Support`}</p>
        </button>
        <div className="absolute bg-[var(--a\/color\/maintenance,#750a1a)] h-[2px] left-[330px] top-[63px] w-[72px]" data-node-id="542:3056" data-name="Current page indicator" />
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Vast_Shadow:Regular'] h-[44px] justify-center leading-[0] left-[1240px] not-italic text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left top-[44px] w-[96px]" data-node-id="542:3057">
          <p className="leading-[1.45]">Student details</p>
        </button>
        <div className="absolute left-[1344px] size-[24px] top-[32px]" data-node-id="542:3058" data-name="Student details icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStudentDetailsIcon} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] tracking-[0.5px] w-[900px]" data-node-id="542:3061">
        STUDENT SUPPORT / MELIORA
      </p>
      <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[72px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[158px] tracking-[-0.5px] w-[1100px]" data-node-id="542:3062">
        Report details
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[72px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[238px] w-[1220px]" data-node-id="542:3063">
        RPT-261123-049 / Submitted 23 Nov 2026, 10:14 IST
      </p>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[72px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[220px]" data-node-id="542:3064">
        <p className="leading-[20px]">← Dashboard</p>
      </a>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[360px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[260px]" data-node-id="542:3066">
        <p className="leading-[20px]">Submit a Report</p>
      </a>
      <a className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Manrope:SemiBold'] font-semibold h-[44px] justify-center leading-[0] left-[672px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[302px] w-[240px]" data-node-id="542:3068">
        <p className="leading-[20px]">My Reports</p>
      </a>
      <div className="absolute bg-[var(--b\/palette\/deep-charcoal,#20232a)] h-[2px] left-[672px] top-[322px] w-[102px]" data-node-id="542:3070" data-name="Current report tab" />
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-[72px] text-[24px] text-[color:var(--b\/color\/text,#20232a)] top-[364px] w-[950px]" data-node-id="542:4152">
        PC 01 keyboard not responding
      </p>
      <div className="absolute bg-[var(--statuscolor,#f2c8d5)] h-[32px] left-[1120px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[364px] w-[248px]" data-node-id="542:4153" data-name="Pending">
        <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[12px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[6px] w-[224px]" data-node-id="542:4154">
          Pending
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[426px] left-[72px] overflow-clip text-[color:var(--b\/color\/text,#20232a)] top-[432px] w-[824px]" data-node-id="542:4155" data-name="Report information">
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[24px] tracking-[0.5px] w-[776px]" data-node-id="542:4156">
          REPORT INFORMATION
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[70px] w-[200px]" data-node-id="542:4157">
          Category
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[240px] text-[16px] top-[70px] w-[560px]" data-node-id="542:4158">
          Hardware issue
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[114px] w-[200px]" data-node-id="542:4159">
          Priority
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[240px] text-[16px] top-[114px] w-[560px]" data-node-id="542:4160">
          High
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[158px] w-[200px]" data-node-id="542:4161">
          Related PC
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[240px] text-[16px] top-[158px] w-[560px]" data-node-id="542:4162">
          PC 01
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[202px] w-[200px]" data-node-id="542:4163">
          Related booking
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[240px] text-[16px] top-[202px] w-[560px]" data-node-id="542:4164">
          BK-261123-01 · 23 Nov, 10:00–12:00
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[268px] w-[776px]" data-node-id="542:4165">
          Detailed description
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[24px] text-[16px] top-[310px] w-[776px]" data-node-id="542:4166">
          Several keys on PC 01 do not respond during my booked session. Restarting did not fix the issue.
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[426px] left-[928px] overflow-clip text-[color:var(--b\/color\/text,#20232a)] top-[432px] w-[440px]" data-node-id="542:4167" data-name="Report progress">
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-[24px] text-[24px] top-[24px] w-[392px]" data-node-id="542:4168">
          Report progress
        </p>
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[92px] tracking-[0.5px] w-[48px]" data-node-id="542:4169">
          01
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[88px] text-[14px] top-[86px] w-[300px]" data-node-id="542:4170">
          Submitted
        </p>
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[158px] tracking-[0.5px] w-[48px]" data-node-id="542:4171">
          02
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[88px] text-[14px] top-[152px] w-[300px]" data-node-id="542:4172">
          Under Review
        </p>
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[224px] tracking-[0.5px] w-[48px]" data-node-id="542:4173">
          03
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[88px] text-[14px] top-[218px] w-[300px]" data-node-id="542:4174">
          In Progress
        </p>
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[290px] tracking-[0.5px] w-[48px]" data-node-id="542:4175">
          04
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[88px] text-[14px] top-[284px] w-[300px]" data-node-id="542:4176">
          Resolved
        </p>
        <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] top-[366px] tracking-[0.5px] w-[392px]" data-node-id="542:4177">
          Pending
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-[var(--b\/palette\/cool-off-white,#f4f5f7)] h-[296px] left-[72px] overflow-clip text-[color:var(--b\/color\/text,#20232a)] top-[890px] w-[824px]" data-node-id="542:4178" data-name="Admin response and resolution">
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-[24px] text-[24px] top-[24px] w-[776px]" data-node-id="542:4179">
          Admin response
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[24px] text-[16px] top-[74px] w-[776px]" data-node-id="542:4180">
          No admin response yet.
        </p>
        <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[24px] text-[14px] top-[154px] w-[776px]" data-node-id="542:4181">
          Resolution details
        </p>
        <p className="absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[24px] text-[16px] top-[192px] w-[776px]" data-node-id="542:4182">
          Not yet resolved.
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[928px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] top-[890px] w-[440px]" data-node-id="542:4183">
        Evidence attachment
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[928px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[930px] w-[440px]" data-node-id="542:4184">
        No file selected
      </p>
      <BButton className="absolute bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[var(--b\/control\/56,56px)] items-center left-[928px] px-[var(--b\/space\/24,24px)] rounded-[var(--b\/radius\/2,2px)] top-[1002px] w-[440px]" label="View evidence details" />
      <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[72px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[1220px] tracking-[0.5px] w-[1296px]" data-node-id="542:4202">
        Last updated: 23 Nov 2026, 10:14 IST
      </p>
    </div>
  );
}
