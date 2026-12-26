const assetPathPrefix = "https://www.figma.com/api/mcp/asset/a9317f15-7f93-4400-b012-69db4d2cf5cb";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgStudentDetailsIcon = `${assetPathPrefix}/33d840c887520793.svg`;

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

export default function StudentStudentNotifications() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start relative size-full" data-node-id="568:2179" data-name="Student / Student notifications">
      <div className="border-[var(--b\/color\/border,#20232a)] border-b border-solid content-start flex flex-wrap gap-[var(--b\/space\/24,16px_24px)] items-start px-[var(--b\/space\/32,32px)] py-[var(--b\/space\/16,16px)] relative shrink-0 w-full" data-node-id="568:5830" data-name="Navigation">
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[40px] relative shrink-0 text-[32px] text-[color:var(--a\/color\/action,#750a1a)] tracking-[0.5px] whitespace-nowrap" data-node-id="568:5831">
          MELIORA
        </p>
        <a className="[word-break:break-word] block cursor-pointer font-['SirinStencil:Regular'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--a\/color\/action,#750a1a)] whitespace-nowrap" data-node-id="568:5833">
          <p className="leading-[1.45]">Overview</p>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Sunshiney:Regular'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] whitespace-nowrap" data-node-id="568:5834">
          <p className="leading-[1.45]">Book a PC</p>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['ZCOOL_KuaiLe:Regular'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] whitespace-nowrap" data-node-id="568:5835">
          <p className="leading-[1.45]">My Bookings</p>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Supermercado:Regular'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--a\/palette\/deep-crimson,#750a1a)] whitespace-nowrap" data-node-id="568:5836">
          <p className="leading-[1.45]">Live PC Availability</p>
        </a>
        <button className="[word-break:break-word] block cursor-pointer font-['Spirax:Regular'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left whitespace-nowrap" data-node-id="568:5837">
          <p className="leading-[1.45]">{`Help & Support`}</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Vast_Shadow:Regular'] leading-[0] not-italic relative shrink-0 text-[16px] text-[color:var(--a\/color\/maintenance,#750a1a)] text-left whitespace-nowrap" data-node-id="568:5839">
          <p className="leading-[1.45]">Profile</p>
        </button>
        <button className="block cursor-pointer relative shrink-0 size-[24px]" data-node-id="568:5840" data-name="Student details icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStudentDetailsIcon} />
        </button>
        <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Waiting List" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/32,32px)] relative shrink-0 w-full" data-node-id="568:5843" data-name="Student notification content">
        <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-full relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[min-content]" data-node-id="568:5844">
          STUDENT WORKSPACE / UPDATES
        </p>
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] min-w-full relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-[min-content]" data-node-id="568:5845">
          Notifications
        </p>
        <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] min-w-full relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-[min-content]" data-node-id="568:5846">
          Booking and report updates for Sample Student · 1VE25CS075.
        </p>
        <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-full relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-[min-content]" data-node-id="568:5847">
          Example events in this design prototype · No push or email is sent.
        </p>
        <div className="[word-break:break-word] content-start cursor-pointer flex flex-wrap font-['Manrope:SemiBold'] font-semibold gap-[var(--b\/space\/16,12px_16px)] items-start leading-[0] overflow-clip relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5848" data-name="Notification navigation">
          <a className="block h-[24px] relative shrink-0 w-[200px]" data-node-id="568:5849">
            <p className="leading-[20px]">Dashboard</p>
          </a>
          <a className="block h-[24px] relative shrink-0 w-[200px]" data-node-id="568:5851">
            <p className="leading-[20px]">My Bookings</p>
          </a>
          <a className="block h-[24px] relative shrink-0 w-[200px]" data-node-id="568:5853">
            <p className="leading-[20px]">Booking QR codes</p>
          </a>
          <a className="block h-[24px] relative shrink-0 w-[200px]" data-node-id="568:5855">
            <p className="leading-[20px]">My Reports</p>
          </a>
        </div>
        <div className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5858" data-name="Booking confirmed">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:5859">
            Booking confirmed
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:5860">
            MEL-2026-001 · AI Laboratory · PC 01 · 28 Nov, 10:00–11:00 AM
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:5861" data-name="Notification action row">
            <p className="flex-[1_0_0] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-px relative text-[12px] tracking-[0.5px]" data-node-id="568:5862">
              Unread
            </p>
            <button className="block cursor-pointer flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[0] min-w-px relative text-[14px] text-left" data-node-id="568:5863">
              <p className="leading-[20px]">View Booking Details →</p>
            </button>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5866" data-name="QR check-in recorded">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:5867">
            QR check-in recorded
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:5868">
            MEL-2026-003 · PC 02 · 27 Nov, 02:01 PM
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:5869" data-name="Notification action row">
            <p className="flex-[1_0_0] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-px relative text-[12px] tracking-[0.5px]" data-node-id="568:5870">
              Unread
            </p>
            <button className="block cursor-pointer flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[0] min-w-px relative text-[14px] text-left" data-node-id="568:5871">
              <p className="leading-[20px]">View Booking Details →</p>
            </button>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5874" data-name="QR check-out recorded · Session completed">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:5875">
            QR check-out recorded · Session completed
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:5876">
            MEL-2026-004 · 26 Nov, 10:01 AM · Duration: 59 minutes
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:5877" data-name="Notification action row">
            <p className="flex-[1_0_0] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-px relative text-[12px] tracking-[0.5px]" data-node-id="568:5878">
              Unread
            </p>
            <button className="block cursor-pointer flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[0] min-w-px relative text-[14px] text-left" data-node-id="568:5879">
              <p className="leading-[20px]">View Booking Details →</p>
            </button>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5882" data-name="Booking cancellation confirmed">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:5883">
            Booking cancellation confirmed
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:5884">
            MEL-2026-005 · 25 November 2026 · No active QR pass
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:5885" data-name="Notification action row">
            <p className="flex-[1_0_0] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-px relative text-[12px] tracking-[0.5px]" data-node-id="568:5886">
              Unread
            </p>
            <button className="block cursor-pointer flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[0] min-w-px relative text-[14px] text-left" data-node-id="568:5887">
              <p className="leading-[20px]">View Booking Details →</p>
            </button>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:5890" data-name="Your complaint has an update">
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] w-full" data-node-id="568:5891">
            Your complaint has an update
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:5892">
            RPT-261123-049 · View the latest admin response and resolution notes
          </p>
          <div className="content-stretch flex gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:5893" data-name="Notification action row">
            <p className="flex-[1_0_0] font-['Roboto_Mono:Light'] font-light leading-[18px] min-w-px relative text-[12px] tracking-[0.5px]" data-node-id="568:5894">
              Unread
            </p>
            <a className="block cursor-pointer flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[0] min-w-px relative text-[14px]" data-node-id="568:5895">
              <p className="leading-[20px]">View Report Details →</p>
            </a>
          </div>
        </div>
        <BButton className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[260px]" label="Mark all as read" />
      </div>
    </div>
  );
}
