const assetPathPrefix = "https://www.figma.com/api/mcp/asset/b76a3449-b5dc-4bdd-9a4e-1fe5f81ba9ba";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;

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

export default function StudentWaitingList() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start p-[var(--b\/space\/48,48px)] relative size-full" data-node-id="688:5028" data-name="Student / Waiting List">
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="688:5029" data-name="Booking navigation">
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="688:5030">
          MELIORA
        </p>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="688:5031" data-name="Student destinations">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="688:5032" data-name="Dashboard responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="688:5033" data-name="Dashboard">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I688:5033;70:894">
                Dashboard
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="688:5034" data-name="My Bookings responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="688:5035" data-name="My Bookings">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I688:5035;70:894">
                My Bookings
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="688:5036" data-name="Session History responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="688:5037" data-name="Session History">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I688:5037;70:894">
                Session History
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="688:5038">
        Sample Student · 1VE25CS075
      </p>
      <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--b\/color\/heading,#20232a)] tracking-[-0.5px] w-full" data-node-id="688:5039">
        Waiting List
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5040">
        Your place in line is not a confirmed booking. A session QR is available only after a booking is confirmed.
      </p>
      <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="688:5041" data-name="Request and queue guidance">
        <div className="content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-[936px]" data-node-id="688:5042" data-name="Your waiting requests">
          <div className="content-stretch flex flex-col gap-[var(--b\/space\/16,16px)] items-start overflow-clip relative shrink-0 w-[936px]" data-node-id="688:3608" data-name="Waiting list">
            <div className="[word-break:break-word] h-[48px] overflow-clip relative shrink-0 text-[color:var(--b\/color\/text,#20232a)] w-[936px]" data-node-id="688:3609" data-name="Waiting list heading">
              <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[32px] left-0 text-[24px] top-0 w-[480px]" data-node-id="688:3610">
                Current waiting request
              </p>
              <p className="absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[804px] text-[12px] top-[10px] tracking-[0.5px] w-[132px]" data-node-id="688:3611">
                01 REQUEST
              </p>
            </div>
            <div className="bg-[var(--b\/color\/background,white)] border-[length:var(--b\/border\/1,1px)] border-[var(--b\/color\/border,#20232a)] border-solid h-[280px] overflow-clip relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-[936px]" data-node-id="688:3612" data-name="PC-01 waiting request">
              <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[48px] left-[31px] text-[40px] text-[color:var(--b\/color\/text,#20232a)] top-[23px] tracking-[-0.5px] w-[180px]" data-node-id="688:3613">
                PC-02
              </p>
              <div className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] h-[32px] left-[259px] overflow-clip rounded-[var(--b\/radius\/999,999px)] top-[31px] w-[172px]" data-node-id="688:3614" data-name="Waiting status">
                <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[18px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[7px] tracking-[0.5px] w-[136px]" data-node-id="688:3615">
                  WAITING
                </p>
              </div>
              <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[79px] w-[440px]" data-node-id="688:3616">
                AI Laboratory / Preferred workstation
              </p>
              <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[127px] w-[440px]" data-node-id="688:3617">
                30 Nov 2026
              </p>
              <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[159px] w-[440px]" data-node-id="688:3618">
                13:00–14:00 IST
              </p>
              <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[31px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[197px] w-[440px]" data-node-id="688:3619">
                I’ll be notified when a slot opens.
              </p>
              <button className="absolute bg-[var(--b\/palette\/powder-pink,#f2c8d5)] block border-[length:var(--b\/border\/1,1px)] border-[var(--controls\/2002-525\/outline,#20232a00)] border-solid cursor-pointer h-[36px] left-[31px] overflow-clip rounded-[var(--b\/radius\/8,8px)] top-[229px] w-[252px]" data-node-id="688:3620" data-name="Remove waiting-list button">
                <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[20px] left-[15px] text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left top-[7px] w-[220px]" data-node-id="688:3621">
                  Remove from Waiting List
                </p>
              </button>
              <div className="absolute bg-[var(--b\/palette\/soft-lavender,#d9cbef)] h-[232px] left-[519px] overflow-clip rounded-[var(--b\/radius\/12,12px)] top-[23px] w-[384px]" data-node-id="688:3622" data-name="Queue position progress">
                <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[20px] tracking-[0.5px] w-[336px]" data-node-id="688:3623">
                  YOUR PLACE IN LINE
                </p>
                <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-[68px] left-[24px] text-[64px] text-[color:var(--b\/color\/text,#20232a)] top-[48px] tracking-[-0.5px] w-[336px]" data-node-id="688:3624">
                  Position #7
                </p>
                <p className="[word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[24px] left-[24px] text-[16px] text-[color:var(--b\/color\/text,#20232a)] top-[124px] w-[336px]" data-node-id="688:3625">
                  6 students ahead of you
                </p>
                <div className="absolute bg-[var(--b\/color\/background,white)] h-[3px] left-[38px] top-[176px] w-[300px]" data-node-id="688:3626" data-name="Queue track" />
                <div className="absolute bg-[var(--b\/color\/action,#20232a)] h-[3px] left-[38px] top-[176px] w-[150px]" data-node-id="688:3627" data-name="Progress to your position" />
                <div className="absolute bg-[var(--b\/color\/background,white)] left-[24px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:3628" data-name="Next in line">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:3629">
                    6
                  </p>
                </div>
                <div className="absolute bg-[var(--b\/color\/action,#20232a)] left-[174px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:3630" data-name="Your position">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/inverse,white)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:3631">
                    7
                  </p>
                </div>
                <div className="absolute bg-[var(--b\/color\/background,white)] left-[324px] overflow-clip rounded-[var(--b\/radius\/999,999px)] size-[28px] top-[164px]" data-node-id="688:3632" data-name="Later in queue">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[14px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] text-center top-[5px] tracking-[0.5px] w-[28px]" data-node-id="688:3633">
                    8
                  </p>
                </div>
                <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[24px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[80px]" data-node-id="688:3634">
                  AHEAD
                </p>
                <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[174px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[80px]" data-node-id="688:3635">
                  YOU
                </p>
                <p className="[word-break:break-word] absolute font-['Roboto_Mono:Light'] font-light leading-[18px] left-[300px] text-[12px] text-[color:var(--b\/color\/text,#20232a)] top-[204px] tracking-[0.5px] w-[60px]" data-node-id="688:3636">
                  LATER
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/16,16px)] items-start min-w-px overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)]" data-node-id="688:5043" data-name="How the waiting list works">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5086">
            A fair queue. A clearer next step.
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5087">
            01 / Priority follows project deadline, then joining time.
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5088">
            02 / A slot offer is not a booking. Review availability before confirming.
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="688:5089">
            03 / QR access belongs to confirmed sessions, never to waiting requests.
          </p>
          <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="688:5090">
            PROTOTYPE PREVIEW
          </p>
          <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Preview availability update" />
        </div>
      </div>
      <div className="content-stretch flex gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="688:5044" data-name="Waiting-list navigation">
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Back to Dashboard" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="My Bookings" />
        <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="View available PCs" />
      </div>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="688:5045">
        Design prototype: queue updates and notifications are simulated. Joining does not issue a booking or a QR.
      </p>
    </div>
  );
}
