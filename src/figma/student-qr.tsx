const assetPathPrefix = "https://www.figma.com/api/mcp/asset/73a180f4-a0e2-4a1c-b831-c8c65b906d84";
const imgSystemBArrowGlyph = `${assetPathPrefix}/b91a70c1d5b27701.svg`;
const imgSystemBArrowGlyph1 = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgSessionQrMel2026001S1 = `${assetPathPrefix}/b944a630b1c55d50.svg`;
const imgSessionQrMel2026003S1 = `${assetPathPrefix}/10f5f722431f6249.svg`;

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

export default function StudentBookingQrCodes() {
  return (
    <div className="bg-[var(--b\/color\/background,white)] content-stretch flex flex-col gap-[var(--b\/space\/24,24px)] items-start p-[var(--b\/space\/48,48px)] relative size-full" data-node-id="568:2177" data-name="Student / Booking QR codes">
      <div className="content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6007" data-name="Booking navigation">
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[68px] relative shrink-0 text-[64px] text-[color:var(--b\/color\/text,#20232a)] tracking-[-0.5px] w-full" data-node-id="568:6008">
          MELIORA
        </p>
        <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6009" data-name="Student destinations">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7993" data-name="Dashboard responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6010" data-name="Dashboard">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6010;70:894">
                Dashboard
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7994" data-name="My Bookings responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6016" data-name="My Bookings">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6016;70:894">
                My Bookings
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7995" data-name="Session History responsive cell">
            <a className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6022" data-name="Session History">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6022;70:894">
                Session History
              </p>
              <BIcon className="relative shrink-0 size-[24px]" />
            </a>
          </div>
          <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] h-[56px] items-center min-w-px px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)]" label="Waiting List" />
        </div>
      </div>
      <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6028">
        Booking QR codes
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6029">
        Each pass belongs to one confirmed laboratory session. Open a booking to view its own QR and session details.
      </p>
      <p className="[word-break:break-word] font-['Roboto_Mono:Light'] font-light leading-[18px] relative shrink-0 text-[12px] text-[color:var(--b\/color\/text,#20232a)] tracking-[0.5px] w-full" data-node-id="568:6030">
        SESSION QR PROTOTYPE · SAMPLE IDENTIFIERS · NO LIVE SCANNING OR VALIDATION
      </p>
      <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Back to My Bookings" />
      <div className="content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6031" data-name="QR codes and booking scanner">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start min-w-[280px] overflow-clip relative" data-node-id="568:6032" data-name="My Booking QR Codes">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6034">
            My Booking QR Codes
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6035">
            Only confirmed bookings and active sessions have an available QR pass.
          </p>
          <div className="content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6036" data-name="MEL-2026-001 existence">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-full" data-node-id="568:6037" data-name="MEL-2026-001 QR card">
              <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,16px_12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6038" data-name="Pass preview and identity">
                <div className="relative shrink-0 size-[98.4px]" data-node-id="568:6039" data-name="Session QR · MEL-2026-001-S1">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSessionQrMel2026001S1} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start min-w-[180px] overflow-clip relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:6311" data-name="Pass booking information">
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:6312">
                    MEL-2026-001
                  </p>
                  <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:6313">
                    PC 01
                  </p>
                  <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:6314">
                    28 November 2026
                  </p>
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:6315">
                    Confirmed
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-start flex flex-wrap font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/12,0px_12px)] items-start leading-[24px] overflow-clip relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6316" data-name="Reserved time">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:6317">
                  10:00 AM
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:6318">
                  11:00 AM
                </p>
              </div>
              <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6319" data-name="Booking pass actions">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7996" data-name="View QR Code responsive cell">
                  <button className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6320" data-name="View QR Code">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I568:6320;70:884">
                      View QR Code
                    </p>
                    <div className="relative shrink-0 size-[24px]" data-node-id="I568:6320;70:885" data-name="B/Icon">
                      <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I568:6320;70:885;70:720" data-name="System B Arrow glyph">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
                      </div>
                    </div>
                  </button>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7997" data-name="View Booking Details responsive cell">
                  <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6326" data-name="View Booking Details">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6326;70:894">
                      View Booking Details
                    </p>
                    <BIcon className="relative shrink-0 size-[24px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6332" data-name="MEL-2026-003 existence">
            <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/12,12px)] shrink-0 w-full" data-node-id="568:6333" data-name="MEL-2026-003 QR card">
              <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,16px_12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6334" data-name="Pass preview and identity">
                <div className="relative shrink-0 size-[98.4px]" data-node-id="568:6335" data-name="Session QR · MEL-2026-003-S1">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSessionQrMel2026003S1} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start min-w-[180px] overflow-clip relative text-[color:var(--b\/color\/text,#20232a)]" data-node-id="568:6607" data-name="Pass booking information">
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:6608">
                    MEL-2026-003
                  </p>
                  <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:6609">
                    PC 02
                  </p>
                  <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:6610">
                    27 November 2026
                  </p>
                  <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full" data-node-id="568:6611">
                    Active
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-start flex flex-wrap font-['Manrope:Regular'] font-normal gap-[var(--b\/space\/12,0px_12px)] items-start leading-[24px] overflow-clip relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6612" data-name="Reserved time">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:6613">
                  02:00 PM
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="568:6614">
                  03:00 PM
                </p>
              </div>
              <div className="content-start flex flex-wrap gap-[var(--b\/space\/12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="568:6615" data-name="Booking pass actions">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7998" data-name="View QR Code responsive cell">
                  <button className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6616" data-name="View QR Code">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/inverse,white)] text-left" data-node-id="I568:6616;70:884">
                      View QR Code
                    </p>
                    <div className="relative shrink-0 size-[24px]" data-node-id="I568:6616;70:885" data-name="B/Icon">
                      <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="I568:6616;70:885;70:720" data-name="System B Arrow glyph">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph1} />
                      </div>
                    </div>
                  </button>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[200px] overflow-clip relative" data-node-id="568:7999" data-name="View Booking Details responsive cell">
                  <button className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" data-node-id="568:6622" data-name="View Booking Details">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[20px] min-w-px relative text-[14px] text-[color:var(--b\/color\/heading,#20232a)] text-left" data-node-id="I568:6622;70:894">
                      View Booking Details
                    </p>
                    <BIcon className="relative shrink-0 size-[24px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--b\/color\/surface,#f4f5f7)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--b\/space\/12,12px)] items-start max-w-[400px] min-w-[280px] overflow-clip p-[var(--b\/space\/24,24px)] relative" data-node-id="568:6033" data-name="Scan Booking QR">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6924">
            Scan Booking QR
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6925">
            Select a booked session before opening its check-in or check-out preview. Waiting-list entries have no QR pass.
          </p>
          <div className="[word-break:break-word] bg-[var(--b\/palette\/deep-charcoal,#20232a)] content-stretch flex flex-col gap-[var(--b\/space\/12,12px)] items-start overflow-clip p-[var(--b\/space\/24,24px)] relative shrink-0 text-[color:var(--b\/color\/inverse,white)] w-full" data-node-id="568:6926" data-name="Booking camera preview">
            <p className="font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] w-full whitespace-pre-wrap" data-node-id="568:6927">{`[  BOOKING QR  ]`}</p>
            <p className="font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] w-full" data-node-id="568:6928">
              Ready to scan
            </p>
          </div>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6929">
            Selected booking
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6930">
            MEL-2026-001
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6931">
            PC 01
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6932">
            QR available
          </p>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--b\/color\/text,#20232a)] w-full" data-node-id="568:6933">
            In the real application, allow camera permission in a supported browser. Here, each camera and verification state is a clickable visual preview.
          </p>
          <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="Open QR Scanner" />
          <BButton appearance="Secondary" className="bg-[var(--b\/color\/secondary,#c5e2f5)] border border-[var(--b\/color\/border,#20232a)] border-solid content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-full" label="View selected Booking Details" />
        </div>
      </div>
    </div>
  );
}
