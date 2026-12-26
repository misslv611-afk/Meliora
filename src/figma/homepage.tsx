const assetPathPrefix = "https://www.figma.com/api/mcp/asset/3870bc1e-d789-4c50-9816-02772a6d8e4a";
const imgSystemBArrowGlyph = `${assetPathPrefix}/6333b33922e1b6ba.svg`;
const imgOpticalLensHolographicCircuitryAndGlass = `${assetPathPrefix}/74e6898747923c3e.png`;
const imgWorkstationGlassAndSilver = `${assetPathPrefix}/32780487c5d601b2.png`;
const imgControlRoomHolographicConsoles = `${assetPathPrefix}/07aea7fa4b1c231b.png`;
const imgProcessorLandscapeMacroStudy = `${assetPathPrefix}/b5e2f95284b4edde.png`;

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
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemBArrowGlyph} />
        </div>
      </div>
    </div>
  );
}

export default function MelioraHomepageConceptB() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="386:1427" data-name="MELIORA — HOMEPAGE CONCEPT B">
      <div className="[word-break:break-word] bg-white border border-[#6a1557] border-solid h-[96px] overflow-clip relative shrink-0 w-full" data-node-id="386:1428" data-name="Navigation · Digital commons">
        <button className="-translate-y-1/2 absolute cursor-pointer flex flex-col font-['Irish_Grover:Regular'] h-[44px] justify-center leading-[0] left-[71px] not-italic text-[#20232a] text-[32px] text-left top-[48px] tracking-[1.4px] w-[220px]" data-node-id="386:1429">
          <p className="leading-[1.2]">MELIORA</p>
        </button>
        <p className="absolute font-['Kirang_Haerang:Regular'] leading-[1.5] left-[305px] not-italic text-[#20232ad1] text-[20px] top-[36px] tracking-[0.5px] w-[300px]" data-node-id="386:1430">
          THE DIGITAL COMMONS
        </p>
        <button className="-translate-y-1/2 absolute cursor-pointer flex flex-col font-['Sour_Gummy:Regular'] font-normal h-[44px] justify-center leading-[0] left-[777px] text-[#20232a] text-[20px] text-left top-[50px] w-[130px]" data-node-id="386:1431" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[1.5]">Computers</p>
        </button>
        <a className="-translate-y-1/2 absolute cursor-pointer flex flex-col font-['Zen_Dots:Regular'] h-[44px] justify-center leading-[0] left-[937px] not-italic text-[#20232a] text-[16px] top-[53px] w-[150px]" data-node-id="386:1432">
          <p className="leading-[1.5]">Student Portal</p>
        </a>
        <a className="-translate-y-1/2 absolute cursor-pointer flex flex-col font-['Trade_Winds:Regular'] h-[44px] justify-center leading-[0] left-[1113px] not-italic text-[#20232a] text-[20px] top-[53px] w-[145px]" data-node-id="386:1433">
          <p className="leading-[1.5]">Admin Portal</p>
        </a>
      </div>
      <div className="bg-[var(--b\/color\/background,white)] content-stretch flex gap-[var(--b\/space\/32,32px)] items-center justify-center overflow-clip py-[var(--b\/space\/8,8px)] relative shrink-0 w-full" data-node-id="618:4904" data-name="Homepage section navigation">
        <button className="content-stretch cursor-pointer flex h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="618:4905" data-name="Home">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="618:4906">
            Home
          </p>
        </button>
        <button className="content-stretch cursor-pointer flex h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="618:4908" data-name="About">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="618:4909">
            About
          </p>
        </button>
        <button className="content-stretch cursor-pointer flex h-[56px] items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="618:4911" data-name="Features">
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[14px] text-[color:var(--b\/color\/text,#20232a)] text-left whitespace-nowrap" data-node-id="618:4912">
            Features
          </p>
        </button>
        <BButton className="bg-[var(--b\/color\/action,#20232a)] content-stretch cursor-pointer flex gap-[12px] h-[56px] items-center px-[var(--b\/space\/24,24px)] relative rounded-[var(--b\/radius\/2,2px)] shrink-0 w-[200px]" label="Get Started" />
      </div>
      <div className="h-[1120px] overflow-clip relative shrink-0 w-full" data-node-id="386:1445" style={{ backgroundImage: "linear-gradient(180deg, rgba(197, 226, 245, 0.13) 0%, rgba(242, 200, 213, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Welcome · A field of possibility">
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[48px] tracking-[0.5px] w-[900px]" data-node-id="386:1446">
          COLLEGE COMPUTER LABORATORY / PC SLOT BOOKING
        </p>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[1044px] not-italic text-[#20232ad1] text-[11px] top-[48px] tracking-[0.5px] w-[324px]" data-node-id="386:1447">
          OPTICS × SYSTEMS × POSSIBILITY
        </p>
        <p className="[word-break:break-word] absolute font-['Cormorant_Garamond:Light'] font-light leading-none left-[64px] text-[#20232a] text-[300px] top-[785px] tracking-[-1.5714px] whitespace-nowrap" data-node-id="386:1448">
          MELIORA
        </p>
        <div className="absolute bg-[#20232a29] h-px left-[72px] top-[752px] w-[1296px]" data-node-id="386:1449" data-name="Identity fine rule" />
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[96px] tracking-[0.5px] w-[500px]" data-node-id="386:1450">
          01 / A NEW WAY IN
        </p>
        <div className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-[0] left-[70px] text-[#20232a] text-[82px] top-[146px] tracking-[-0.8px] w-[550px]" data-node-id="386:1451">
          <p className="leading-none mb-0">Where ideas</p>
          <p className="leading-none">find a seat.</p>
        </div>
        <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[72px] text-[#20232ad1] text-[18px] top-[371px] w-[505px]" data-node-id="386:1452">
          <p className="leading-[1.65] mb-0">Reserve a PC. Plan your time.</p>
          <p className="leading-[1.65]">Make room for your next big idea.</p>
        </div>
        <button className="[word-break:break-word] absolute bg-[#20232a] block cursor-pointer h-[58px] left-[72px] overflow-clip rounded-[2px] text-left text-white top-[493px] w-[280px]" data-node-id="386:1453" data-name="Find your portal">
          <p className="absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[23px] text-[14px] top-[18px] w-[204px]" data-node-id="386:1454">
            Find your portal
          </p>
          <p className="absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.3] left-[232px] text-[24px] top-[13px] w-[28px]" data-node-id="386:1455">
            ↗
          </p>
        </button>
        <button className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Space_Grotesk:Medium'] font-medium h-[44px] justify-center leading-[0] left-[72px] text-[#20232a] text-[14px] text-left top-[597.5px] w-[440px]" data-node-id="386:1456">
          <p className="leading-[1.5]">Explore the computers ↓</p>
        </button>
        <div className="absolute bg-white h-[656px] left-[628px] overflow-clip top-[96px] w-[779px]" data-node-id="386:1457" data-name="Optical systems · Collage field">
          <div className="absolute h-[580px] left-0 top-0 w-[740px]" data-node-id="386:1458" data-name="Optical lens · Holographic circuitry and glass">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgOpticalLensHolographicCircuitryAndGlass} />
          </div>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[24px] not-italic text-[#20232acc] text-[11px] top-[20px] tracking-[0.5px] w-[692px]" data-node-id="386:1459">
            FIG. 01 / OPTICAL SYSTEMS
          </p>
          <div className="absolute bg-[#20232a29] h-px left-[17px] top-[547px] w-[12px]" data-node-id="386:1460" data-name="Optical origin horizontal" />
          <div className="absolute bg-[#20232a29] h-[12px] left-[23px] top-[541px] w-px" data-node-id="386:1461" data-name="Optical origin vertical" />
          <div className="[word-break:break-word] absolute backdrop-blur-[9px] bg-[#ffffffb3] border border-[#ffffffe6] border-solid h-[106px] left-[382px] not-italic overflow-clip rounded-[3px] top-[442px] w-[334px]" data-node-id="386:1462" data-name="Glass observation label">
            <p className="absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[19px] text-[#20232ad1] text-[11px] top-[16px] tracking-[0.5px] w-[305px]" data-node-id="386:1463">
              MELIORA / DIGITAL COMMONS
            </p>
            <p className="absolute font-['Instrument_Serif:Regular'] leading-[1.3] left-[19px] text-[#20232a] text-[22px] top-[46px] w-[305px]" data-node-id="386:1464">
              A place for what’s next.
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[628px] not-italic text-[#20232ad1] text-[11px] top-[708px] tracking-[0.5px] w-[740px]" data-node-id="386:1465">
          OPTICAL HARDWARE / WOVEN SIGNALS / LIQUID GLASS
        </p>
      </div>
      <div className="bg-white content-start flex flex-wrap gap-[var(--b\/space\/24,24px)] items-start overflow-clip px-[72px] py-[var(--b\/space\/32,32px)] relative shrink-0 w-full" data-node-id="386:1466" data-name="Portals · Two ways in">
        <div className="flex-[1_0_0] h-[804px] min-w-[320px] overflow-clip relative" data-node-id="386:1467" style={{ backgroundImage: "linear-gradient(90deg, rgba(242, 200, 213, 0.22) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgb(244, 245, 247) 0%, rgb(244, 245, 247) 100%)" }} data-name="Student Portal · Personal computing">
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[24px] tracking-[0.5px]" data-node-id="386:1468">
            01 / FOR STUDENTS
          </p>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[756px] tracking-[0.5px]" data-node-id="386:1469">{`LEARN & EXPLORE`}</p>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.05] left-[32px] not-italic right-[32px] text-[#20232a] text-[94px] top-[64px]" data-node-id="386:1470">
            Student
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.1] left-[32px] right-[32px] text-[#20232a] text-[50px] top-[168px] tracking-[-1.8px]" data-node-id="386:1471">
            Portal
          </p>
          <div className="absolute h-[212px] left-[32px] right-[32px] top-[240px]" data-node-id="386:1472" data-name="Workstation · Glass and silver">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWorkstationGlassAndSilver} />
          </div>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[476px] tracking-[0.5px]" data-node-id="386:1473">
            STUDY 02 / PERSONAL COMPUTING
          </p>
          <div className="absolute bg-[#20232a29] h-px left-[32px] right-[32px] top-[508px]" data-node-id="386:1474" data-name="Student copy divider" />
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[32px] right-[32px] text-[#20232ad1] text-[18px] top-[540px]" data-node-id="386:1475">
            <p className="leading-[1.65] mb-0">Your next productive session starts here.</p>
            <p className="leading-[1.65]">Find an available PC and make it yours.</p>
          </div>
          <a className="[word-break:break-word] absolute bg-[#20232a] block cursor-pointer h-[58px] left-[32px] overflow-clip right-[32px] rounded-[2px] text-left text-white top-[640px]" data-node-id="386:1476" data-name="Enter Student Portal">
            <p className="absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[24px] right-[60px] text-[14px] top-[18px]" data-node-id="386:1477">
              Enter Student Portal
            </p>
            <p className="absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.3] right-[48px] text-[24px] top-[13px] translate-x-full w-[28px]" data-node-id="386:1478">
              ↗
            </p>
          </a>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[722px] tracking-[0.5px]" data-node-id="386:1479">{`VIEW AVAILABLE PCs / BOOK & MANAGE SLOTS`}</p>
        </div>
        <div className="bg-[#d9cbef] flex-[1_0_0] h-[804px] min-w-[320px] overflow-clip relative" data-node-id="386:1480" data-name="Admin Portal · Folded systems">
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[24px] tracking-[0.5px]" data-node-id="386:1481">
            02 / LAB ADMINISTRATION
          </p>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[756px] tracking-[0.5px]" data-node-id="386:1482">{`MANAGE & SUPPORT`}</p>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.05] left-[32px] not-italic right-[32px] text-[#20232a] text-[94px] top-[64px]" data-node-id="386:1483">
            Admin
          </p>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.1] left-[32px] right-[32px] text-[#20232a] text-[50px] top-[168px] tracking-[-1.8px]" data-node-id="386:1484">
            Portal
          </p>
          <div className="absolute bg-white h-[212px] left-[32px] overflow-clip right-[32px] top-[240px]" data-node-id="386:1485" data-name="Control room · Observation field">
            <div className="absolute h-[212px] left-0 top-0 w-[612px]" data-node-id="386:1486" data-name="Control room · Holographic consoles">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgControlRoomHolographicConsoles} />
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[476px] tracking-[0.5px]" data-node-id="386:1487">
            STUDY 03 / CONTROL SYSTEMS
          </p>
          <div className="absolute bg-[#20232a29] h-px left-[32px] right-[32px] top-[508px]" data-node-id="386:1488" data-name="Admin copy divider" />
          <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[32px] right-[32px] text-[#20232ad1] text-[18px] top-[540px]" data-node-id="386:1489">
            <p className="leading-[1.65] mb-0">Keep your computer lab running smoothly.</p>
            <p className="leading-[1.65]">Manage bookings, PCs, and lab availability.</p>
          </div>
          <a className="[word-break:break-word] absolute backdrop-blur-[8px] bg-[#ffffff99] block border border-[#20232a3d] border-solid cursor-pointer h-[58px] left-[32px] overflow-clip right-[32px] rounded-[2px] text-[#20232a] text-left top-[640px]" data-node-id="386:1490" data-name="Enter Admin Portal">
            <p className="absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[23px] right-[59px] text-[14px] top-[17px]" data-node-id="386:1491">
              Enter Admin Portal
            </p>
            <p className="absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.3] right-[47px] text-[24px] top-[12px] translate-x-full w-[28px]" data-node-id="386:1492">
              ↗
            </p>
          </a>
          <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[32px] not-italic right-[32px] text-[#20232ad1] text-[11px] top-[722px] tracking-[0.5px]" data-node-id="386:1493">
            RESERVATIONS / PCs / LAB AVAILABILITY
          </p>
        </div>
      </div>
      <div className="bg-[#f4f5f7] h-[800px] overflow-clip relative shrink-0 w-full" data-node-id="386:1494" data-name="Available computers · Editorial preview">
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[62px] tracking-[0.4px] w-[850px]" data-node-id="386:1495">
          AVAILABLE COMPUTERS / PREVIEW
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.1] left-[68px] not-italic text-[#20232a] text-[80px] top-[112px] w-[760px]" data-node-id="386:1496">
          Your next workstation.
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.5] left-[72px] text-[#20232ad1] text-[17px] top-[226px] w-[950px]" data-node-id="386:1497">
          Explore laboratory PCs and choose a slot that fits your day.
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[876px] text-[#20232ae6] text-[13px] top-[145px] w-[492px]" data-node-id="386:1498">
          Sample availability · Sign in for current slots.
        </p>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[876px] not-italic text-[#20232ad1] text-[11px] top-[193px] tracking-[0.4px] w-[492px]" data-node-id="386:1499">
          CURRENT INVENTORY / SELECT AN AVAILABLE PC
        </p>
        <button className="absolute block cursor-pointer h-[360px] left-[72px] overflow-clip top-[304px] w-[306px]" data-node-id="386:1500" data-name="PC—01 · Available">
          <div className="absolute bg-[#20232a29] h-px left-0 top-0 w-[306px]" data-node-id="386:1501" data-name="Computer fine rule" />
          <div className="absolute h-[176px] left-0 top-[30px] w-[306px]" data-node-id="386:1502" data-name="Hardware study 01">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWorkstationGlassAndSilver} />
          </div>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.5] left-0 not-italic text-[#20232a] text-[44px] text-left top-[234px] w-[158px]" data-node-id="386:1503">
            PC-01
          </p>
          <div className="absolute bg-[#c5e2f5] h-[29px] left-[170px] overflow-clip rounded-[15px] top-[253px] w-[136px]" data-node-id="386:1504" data-name="Preview status">
            <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[16px] text-[#20232a] text-[11px] text-left top-[6px] w-[104px]" data-node-id="386:1505">
              View PC
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.5] left-0 text-[#20232adb] text-[14px] text-left top-[310px] w-[306px]" data-node-id="386:1506">
            Available
          </p>
        </button>
        <button className="absolute block cursor-pointer h-[360px] left-[402px] overflow-clip top-[304px] w-[306px]" data-node-id="386:1507" data-name="PC—02 · Available">
          <div className="absolute bg-[#20232a29] h-px left-0 top-0 w-[306px]" data-node-id="386:1508" data-name="Computer fine rule" />
          <div className="absolute h-[176px] left-0 top-[30px] w-[306px]" data-node-id="386:1509" data-name="Hardware study 02">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgControlRoomHolographicConsoles} />
          </div>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[1.5] left-0 not-italic text-[#20232a] text-[44px] text-left top-[234px] w-[158px]" data-node-id="386:1510">
            PC-02
          </p>
          <div className="absolute bg-[#c5e2f5] h-[29px] left-[170px] overflow-clip rounded-[15px] top-[253px] w-[136px]" data-node-id="386:1511" data-name="Preview status">
            <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[16px] text-[#20232a] text-[11px] text-left top-[6px] w-[104px]" data-node-id="386:1512">
              View PC
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.5] left-0 text-[#20232adb] text-[14px] text-left top-[310px] w-[306px]" data-node-id="386:1513">
            In use
          </p>
        </button>
        <div className="absolute bg-[#20232a29] h-px left-[72px] top-[709px] w-[1296px]" data-node-id="386:1528" data-name="Availability note rule" />
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.5] left-[72px] text-[#20232ad1] text-[14px] top-[737px] w-[1296px]" data-node-id="386:1529">
          Availability follows the shared inventory. PCs under maintenance cannot be booked.
        </p>
      </div>
      <div className="bg-white h-[1000px] overflow-clip relative shrink-0 w-full" data-node-id="386:1530" data-name="Laboratory · The connected material">
        <div className="absolute h-[500px] left-[72px] top-[360px] w-[1296px]" data-node-id="386:1531" data-name="Processor landscape · Macro study">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProcessorLandscapeMacroStudy} />
        </div>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[66px] tracking-[0.5px] w-[700px]" data-node-id="386:1532">
          03 / THE LABORATORY
        </p>
        <div className="[word-break:break-word] absolute font-['Instrument_Serif:Regular'] leading-[0] left-[68px] not-italic text-[#20232a] text-[78px] top-[130px] w-[700px]" data-node-id="386:1533">
          <p className="leading-[1.05] mb-0">Space to think.</p>
          <p className="leading-[1.05]">Tools to build.</p>
        </div>
        <div className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[0] left-[930px] text-[#20232ad1] text-[18px] top-[145px] w-[438px]" data-node-id="386:1534">
          <p className="leading-[1.65] mb-0">A closer look at the systems that power</p>
          <p className="leading-[1.65]">our digital commons.</p>
        </div>
        <div className="absolute bg-[#20232a29] h-px left-[930px] top-[242px] w-[438px]" data-node-id="386:1535" data-name="Laboratory fine rule" />
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[930px] not-italic text-[#20232ad1] text-[11px] top-[273px] tracking-[0.5px] w-[438px]" data-node-id="386:1536">
          PROCESSORS / CIRCUITS / POSSIBILITY
        </p>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[912px] tracking-[0.5px] w-[820px]" data-node-id="386:1537">
          STUDY 04 / ELECTRONIC LANDSCAPES
        </p>
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[930px] not-italic text-[#20232a] text-[11px] top-[948px] tracking-[0.5px] w-[438px]" data-node-id="386:1538">
          LAB STUDY / CAMPUS COMPUTING
        </p>
      </div>
      <div className="bg-[#c5e2f5] h-[450px] overflow-clip relative shrink-0 w-full" data-node-id="386:1539" data-name="Booking · A simple sequence">
        <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[72px] not-italic text-[#20232ad1] text-[11px] top-[62px] tracking-[0.5px] w-[700px]" data-node-id="386:1540">
          04 / THE BOOKING SEQUENCE
        </p>
        <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-[1.15] left-[68px] text-[#20232a] text-[68px] top-[111px] tracking-[-0.5px] w-[1296px]" data-node-id="386:1541">
          From login to logged in.
        </p>
        <div className="absolute bg-[#20232a29] h-px left-[72px] top-[255px] w-[400px]" data-node-id="386:1542" data-name="Step 01 fine rule" />
        <p className="[word-break:break-word] absolute font-['Barlow_Condensed:Bold'] leading-[1.3] left-[72px] not-italic text-[#20232a] text-[30px] top-[278px] w-[56px]" data-node-id="386:1543">
          01
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[136px] text-[#20232a] text-[18px] top-[278px] w-[336px]" data-node-id="386:1544">
          Sign in
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.55] left-[136px] text-[#20232ad1] text-[16px] top-[321px] w-[336px]" data-node-id="386:1545">
          Use your college credentials.
        </p>
        <div className="absolute bg-[#20232a29] h-px left-[520px] top-[255px] w-[400px]" data-node-id="386:1546" data-name="Step 02 fine rule" />
        <p className="[word-break:break-word] absolute font-['Barlow_Condensed:Bold'] leading-[1.3] left-[520px] not-italic text-[#20232a] text-[30px] top-[278px] w-[56px]" data-node-id="386:1547">
          02
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[584px] text-[#20232a] text-[18px] top-[278px] w-[336px]" data-node-id="386:1548">
          Choose your slot
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.55] left-[584px] text-[#20232ad1] text-[16px] top-[321px] w-[336px]" data-node-id="386:1549">
          Find a PC and a time that suits you.
        </p>
        <div className="absolute bg-[#20232a29] h-px left-[968px] top-[255px] w-[400px]" data-node-id="386:1550" data-name="Step 03 fine rule" />
        <p className="[word-break:break-word] absolute font-['Barlow_Condensed:Bold'] leading-[1.3] left-[968px] not-italic text-[#20232a] text-[30px] top-[278px] w-[56px]" data-node-id="386:1551">
          03
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Medium'] font-medium leading-[1.5] left-[1032px] text-[#20232a] text-[18px] top-[278px] w-[336px]" data-node-id="386:1552">
          Make room for ideas
        </p>
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.55] left-[1032px] text-[#20232ad1] text-[16px] top-[321px] w-[336px]" data-node-id="386:1553">
          Show up, log in, and get started.
        </p>
      </div>
      <div className="[word-break:break-word] bg-[#f4f5f7] h-[200px] overflow-clip relative shrink-0 w-full" data-node-id="386:1554" data-name="Footer">
        <p className="absolute font-['Instrument_Serif:Regular'] leading-[1.2] left-[72px] not-italic text-[#20232a] text-[46px] top-[42px] tracking-[1.6px] w-[550px]" data-node-id="386:1555">
          MELIORA
        </p>
        <p className="absolute font-['Space_Grotesk:Regular'] font-normal leading-[1.5] left-[73px] text-[#20232ad1] text-[14px] top-[121px] w-[600px]" data-node-id="386:1556">
          More access. More possibilities.
        </p>
        <button className="-translate-y-1/2 absolute cursor-pointer flex flex-col font-['Space_Grotesk:Regular'] font-normal h-[44px] justify-center leading-[0] left-[932px] text-[#20232a] text-[14px] text-left top-[69px] w-[436px]" data-node-id="386:1557">
          <p className="leading-[1.55]">Need a hand? Contact your lab administrator.</p>
        </button>
        <p className="absolute font-['IBM_Plex_Mono:Regular'] leading-[1.5] left-[932px] not-italic text-[#20232ad1] text-[11px] top-[126px] tracking-[0.5px] w-[436px]" data-node-id="386:1558">
          CAMPUS / PC BOOKING
        </p>
      </div>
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
These styles are contained in the design: MELIORA / System B / UI label: Font(family: "Manrope", style: SemiBold, size: 14, weight: 600, lineHeight: 20, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## B/Button
**Node ID:** 70:903

System B only. Primary / Secondary × Default / Disabled. Label is editable; disabled variants are visual specifications, not wired behavior.

## B/Icon
**Node ID:** 70:744

System B only · 24 px box / 20 px glyph / 1.5 px stroke.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.