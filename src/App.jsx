import React, { useCallback, useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import MelioraHomepage from "./figma/homepage.tsx";
import StudentDashboard from "./figma/dashboard.tsx";
import StudentDetails from "./figma/booking-student.tsx";
import ProjectSelection from "./figma/booking-project.tsx";
import ManualProject from "./figma/booking-manual-project.tsx";
import PcSelection from "./figma/booking-pc.tsx";
import DateTimeScheduling from "./figma/booking-schedule.tsx";
import BookingSummary from "./figma/booking-summary.tsx";
import BookingConfirmation from "./figma/booking-confirmation.tsx";
import MyBookings from "./figma/my-bookings.tsx";
import AdminDashboard from "./figma/admin-dashboard.tsx";
import AdminBookings from "./figma/admin-bookings.tsx";
import AdminPcManagement from "./figma/admin-pc-management.tsx";
import AdminWaitingList from "./figma/admin-waiting-list.tsx";
import AdminBookingManagement from "./figma/admin-booking-management.tsx";
import AdminPcOverview from "./figma/admin-pc-overview.tsx";
import AdminReports from "./figma/admin-reports.tsx";
import AdminLabManagement from "./figma/admin-lab-management.tsx";
import StudentReportDetails from "./figma/student-report-details.tsx";
import StudentSubmitReport from "./figma/student-submit-report.tsx";
import StudentQrCodes from "./figma/student-qr.tsx";
import StudentSessionHistory from "./figma/student-history.tsx";
import StudentWaitingList from "./figma/student-waiting-list.tsx";
import StudentMyReports from "./figma/student-my-reports.tsx";
import StudentNotifications from "./figma/student-notifications.tsx";
import "./figma-runtime.css";

const SCREENS = {
  home: MelioraHomepage,
  dashboard: StudentDashboard,
  studentDetails: StudentDetails,
  project: ProjectSelection,
  manualProject: ManualProject,
  pc: PcSelection,
  schedule: DateTimeScheduling,
  summary: BookingSummary,
  confirmation: BookingConfirmation,
  bookings: MyBookings,
  qr: StudentQrCodes,
  history: StudentSessionHistory,
  waiting: StudentWaitingList,
  myReports: StudentMyReports,
  notifications: StudentNotifications,
  report: StudentSubmitReport,
  admin: AdminDashboard,
  adminBookings: AdminBookings,
  adminPcs: AdminPcManagement,
  adminWaiting: AdminWaitingList,
  adminBookingManagement: AdminBookingManagement,
  adminPcOverview: AdminPcOverview,
  adminReports: AdminReports,
  adminLabManagement: AdminLabManagement,
  reportDetails: StudentReportDetails,
};

const NODE_ROUTES = {
  // Homepage and portal entry
  "386:1432": "dashboard", "386:1433": "admin",
  "386:1476": "dashboard", "386:1490": "admin",
  // Student dashboard
  "386:932": "studentDetails", "386:933": "bookings",
  "386:942": "home", "386:946": "studentDetails",
  "386:960": "bookings", "386:970": "history",
  "542:5223": "report", "542:5230": "myReports",
  "568:4431": "bookings", "568:4433": "qr", "568:4435": "history",
  "568:4439": "home",
  "386:1264": "bookings", "688:5120": "waiting", "688:5121": "waiting",
  "568:4437": "notifications", "568:4525": "notifications",
  // Booking journey
  "386:1619": "project", "457:896": "dashboard",
  "386:1680": "manualProject", "386:1685": "studentDetails",
  "457:890": "pc", "386:1748": "project", "386:1749": "pc",
  "386:1813": "project", "386:1815": "schedule",
  "386:1959": "pc", "386:1961": "summary",
  "386:2042": "studentDetails", "386:2044": "confirmation",
  "386:2119": "bookings", "688:5146": "qr",
  // My bookings, QR, history, reports
  "568:3442": "dashboard", "568:3448": "studentDetails",
  "568:3454": "bookings", "568:3460": "qr", "568:3466": "history",
  "568:3520": "studentDetails", "568:3526": "qr", "568:3532": "history",
  "568:6010": "dashboard", "568:6016": "bookings", "568:6022": "history",
  "568:6946": "bookings", "568:6959": "dashboard",
  "568:6965": "studentDetails", "568:6971": "bookings",
  "568:6977": "qr", "568:6983": "history", "568:6989": "myReports",
  "688:5033": "dashboard", "688:5035": "bookings", "688:5037": "history",
  "688:5097": "dashboard", "688:5103": "bookings", "688:5109": "pc",
  "542:3029": "dashboard", "542:3030": "studentDetails", "542:3031": "bookings",
  "542:3042": "dashboard", "542:3044": "report",
  "568:5833": "dashboard", "568:5834": "studentDetails", "568:5835": "bookings",
  "568:5836": "dashboard", "568:5850": "dashboard", "568:5851": "bookings",
  "568:5853": "qr", "568:5855": "myReports", "688:5140": "waiting",
  "568:7663": "studentDetails", "568:7670": "dashboard", "568:7676": "bookings",
  "688:5080": "pc",
  "542:2823": "dashboard", "542:2824": "studentDetails",
  "542:2825": "bookings", "542:2836": "dashboard", "542:2839": "report",
  // Admin navigation
  "466:2402": "adminBookings", "466:2449": "adminPcOverview",
  "466:2488": "adminWaiting", "568:5717": "adminBookingManagement",
  "466:10795": "adminPcOverview", "466:5428": "adminPcs",
  "568:2217": "adminBookings", "568:2223": "adminPcs",
  "542:5237": "adminReports", "542:4278": "admin",
  "542:4033": "reportDetails", "568:5895": "reportDetails",
  "618:4920": "adminLabManagement", "618:4944": "adminLabManagement", "618:4950": "adminLabManagement",
  "618:4968": "adminReports", "618:4977": "adminReports", "618:4980": "adminReports",
  "466:7417": "admin", "466:7420": "home", "466:9167": "adminPcOverview",
  "466:7399": "admin", "466:7402": "home",
};

const ACTION_NODES = new Set(["688:3620","688:5073","688:5091"]);
const OVERLAY_TRIGGERS = {
  "618:4923": "542:3422", "618:4947": "542:3422", "618:4953": "542:3422",
  "386:1623": "466:8332", "386:1690": "466:8332", "386:1753": "466:8332", "386:1819": "466:8332",
  "466:10830": "466:10369",
  "568:6320": "386:4117", "568:6326": "386:4071",
  "568:5863": "386:4071", "568:5871": "386:4071", "568:5879": "386:4071",
  "568:5887": "386:4071", "568:5903": "386:4071",
  "568:6616": "386:4117", "568:6622": "386:4071",
  "568:6912": "386:4117", "568:6918": "386:4071",
  "568:6934": "542:3422", "568:6940": "386:4071",
  "568:3793": "386:4071", "568:3799": "386:4117", "568:3805": "568:3744",
  "568:3843": "386:4071", "568:3849": "386:4117", "568:3855": "568:3744",
  "568:3893": "386:4071", "568:3899": "386:4117", "568:3905": "568:3744",
  "568:3943": "386:4071", "568:3949": "386:4117", "568:3955": "568:3744",
  "568:3993": "386:4071", "568:3999": "386:4117", "568:4005": "568:3744",
  "568:4043": "386:4071", "568:4049": "386:4117", "568:4055": "568:3744",
};
const OVERLAYS = {
  "466:8040": { title: "Help & support", body: "Contact the AI Lab administrator for assistance with your reservation or workstation." },
  "466:8332": { title: "Student details", body: "Your student profile is used to associate reservations with your USN." },
  "466:10369": { title: "PC inventory", body: "Choose an available workstation from the laboratory inventory." },
  "386:4071": { title: "Booking details", body: "Review the selected reservation details." },
  "386:4117": { title: "Session QR", body: "A unique QR code is generated for the latest reservation in this browser. Live attendance verification still requires a connected backend." },
  "568:3744": { title: "Cancel booking", body: "Are you sure you want to cancel this reservation?" },
  "542:3422": { title: "QR scanner", body: "Camera-based QR verification requires a connected device and a real verification service." },
  "466:6508": { title: "Enter details", body: "Complete the required information to continue." },
};

const FIELD_NODES = new Set(["386:1603","386:1604","386:1605","688:4951","688:4956","688:4961","688:4966","386:1727","386:1733","386:1735","386:1953"]);
const CLEAR_NODES = new Set(["688:4948","688:4953","688:4958","688:4963"]);
const PROJECT_NODES = { "386:1662": "StudyMate", "386:1665": "EcoLens" };
const PC_NODES = { "386:1787": "PC-01", "386:1793": "PC-02" };
const DATE_NODES = { "386:1909": "2026-11-23", "386:1911": "2026-11-24", "386:1913": "2026-11-25", "386:1915": "2026-11-26", "386:1917": "2026-11-27", "386:1919": "2026-11-28", "386:1921": "2026-11-29", "386:1923": "2026-11-30" };
const TIME_NODES = { "386:1935": "13:00", "386:1938": "10:00", "386:1941": "14:00" };
const DURATION_NODES = { "386:1946": "1 hour", "386:1948": "1.5 hours", "386:1950": "2 hours" };
const SPECIAL_NODES = new Set([...Object.keys(PROJECT_NODES), ...Object.keys(PC_NODES), ...Object.keys(DATE_NODES), ...Object.keys(TIME_NODES), ...Object.keys(DURATION_NODES)]);
function getNodeId(element, boundary) {
  let current = element;
  while (current && current !== boundary) {
    const id = current.getAttribute?.("data-node-id");
    if (id && (NODE_ROUTES[id] || OVERLAYS[id] || OVERLAY_TRIGGERS[id] || FIELD_NODES.has(id) || CLEAR_NODES.has(id) || SPECIAL_NODES.has(id) || ACTION_NODES.has(id))) return id;
    current = current.parentElement;
  }
  return "";
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [overlay, setOverlay] = useState(null);
  const [student, setStudent] = useState({ name: "", usn: "", department: "Computer Science" });
  const [project, setProject] = useState("StudyMate");
  const [projectDraft, setProjectDraft] = useState({ name: "", description: "", deadline: "" });
  const [booking, setBooking] = useState({ pc: "PC-01", date: "2026-11-23", time: "10:00", duration: "2 hours", purpose: "" });
  const [notice, setNotice] = useState("");
  const [savedBookings, setSavedBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem("meliora_figma_bookings") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("meliora_figma_bookings", JSON.stringify(savedBookings));
  }, [savedBookings]);

  const navigate = useCallback((next) => {
    if (SCREENS[next]) {
      setScreen(next);
      setOverlay(null);
      setNotice("");
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const openOverlay = useCallback((id) => {
    const item = OVERLAYS[id];
    if (item) setOverlay({ ...item, id });
  }, []);

  const finishBooking = useCallback(() => {
    if (!student.name.trim() || !/^[A-Z0-9-]{5,20}$/i.test(student.usn.trim())) {
      setOverlay({ title: "Complete student details", body: "Enter your full name and valid USN before confirming the booking.", id: "student-form" });
      return;
    }
    const record = {
      id: "MEL-" + Date.now().toString().slice(-7),
      student: student.name.trim(),
      usn: student.usn.trim().toUpperCase(),
      project,
      ...booking,
      status: "Confirmed",
      sessionToken: "MELIORA-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    setSavedBookings((items) => [record, ...items]);
    navigate("confirmation");
  }, [student, project, booking, navigate]);

  const handleClick = useCallback((event) => {
    const root = event.currentTarget;
    const nodeId = getNodeId(event.target, root);
    const route = NODE_ROUTES[nodeId];
    if (CLEAR_NODES.has(nodeId)) {
      event.preventDefault();
      if (nodeId === "688:4948" || nodeId === "688:4958") setStudent((s) => ({ ...s, name: "" }));
      if (nodeId === "688:4953" || nodeId === "688:4963") setStudent((s) => ({ ...s, usn: "" }));
      setNotice("Student field cleared.");
      return;
    }
    if (ACTION_NODES.has(nodeId)) {
      event.preventDefault();
      if (nodeId === "688:3620") setNotice("Waiting-list request removed.");
      if (nodeId === "688:5073") setNotice("Your session request has been added to the waiting list.");
      if (nodeId === "688:5091") setNotice("Availability preview updated.");
      return;
    }
    if (FIELD_NODES.has(nodeId)) {
      event.preventDefault();
      if (["386:1727","386:1733","386:1735"].includes(nodeId)) {
        setOverlay({ title: "Project details", body: "Add the information for your new project.", id: "project-form" });
      } else if (nodeId === "386:1953") {
        setOverlay({ title: "Session purpose", body: "Describe what you plan to work on during this session.", id: "purpose-form" });
      } else {
        setOverlay({ title: "Student details", body: "Enter your name, USN and department to continue.", id: "student-form" });
      }
      return;
    }
    if (PROJECT_NODES[nodeId]) { event.preventDefault(); setProject(PROJECT_NODES[nodeId]); setNotice("Project selected: " + PROJECT_NODES[nodeId]); return; }
    if (PC_NODES[nodeId]) {
      event.preventDefault();
      if (nodeId === "386:1793") { setNotice("PC-02 is currently in use. Choose another available workstation or a future slot."); return; }
      setBooking((b) => ({ ...b, pc: PC_NODES[nodeId] }));
      setNotice("Workstation selected: " + PC_NODES[nodeId]);
      return;
    }
    if (DATE_NODES[nodeId]) { event.preventDefault(); setBooking((b) => ({ ...b, date: DATE_NODES[nodeId] })); setNotice("Date selected: " + DATE_NODES[nodeId]); return; }
    if (TIME_NODES[nodeId]) { event.preventDefault(); setBooking((b) => ({ ...b, time: TIME_NODES[nodeId] })); setNotice("Start time selected: " + TIME_NODES[nodeId]); return; }
    if (DURATION_NODES[nodeId]) { event.preventDefault(); setBooking((b) => ({ ...b, duration: DURATION_NODES[nodeId] })); setNotice("Duration selected: " + DURATION_NODES[nodeId]); return; }
    if (OVERLAY_TRIGGERS[nodeId]) {
      event.preventDefault();
      openOverlay(OVERLAY_TRIGGERS[nodeId]);
      return;
    }
    if (OVERLAYS[nodeId]) {
      event.preventDefault();
      openOverlay(nodeId);
      return;
    }
    if (route) {
      if (nodeId === "386:1619" && (!student.name.trim() || !student.usn.trim())) {
        event.preventDefault();
        setOverlay({ title: "Student details required", body: "Enter your full name and USN before continuing.", id: "student-form" });
        return;
      }
      if (nodeId === "386:2044") {
        event.preventDefault();
        finishBooking();
        return;
      }
      event.preventDefault();
      navigate(route);
      return;
    }

    const text = (event.target?.closest?.("button,a,[data-name]")?.textContent || event.target?.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (/enter student portal|student navigation/.test(text)) return navigate("dashboard");
    if (/enter admin portal|admin navigation/.test(text)) return navigate("admin");
    if (/book a pc|book a slot|reserve a workstation/.test(text)) return navigate("studentDetails");
    if (/my bookings|view all bookings/.test(text)) return navigate("bookings");
    if (/qr access|booking qr codes|session qr/.test(text)) return navigate("qr");
    if (/session history/.test(text)) return navigate("history");
    if (/my reports/.test(text)) return navigate("myReports");
    if (/submit a report|report a pc issue/.test(text)) return navigate("report");
    if (/dashboard|overview/.test(text)) return navigate("dashboard");
    if (/admin bookings|review requests|booking requests/.test(text)) return navigate("adminBookings");
    if (/booking management/.test(text)) return navigate("adminBookingManagement");
    if (/waiting list/.test(text) && screen.startsWith("admin")) return navigate("adminWaiting");
    if (/pc overview|pc inventory/.test(text)) return navigate("adminPcOverview");
    if (/pc management|view inventory|lab management/.test(text)) return navigate("adminPcs");
    if (/reports & complaints|admin reports/.test(text)) return navigate("adminReports");
    if (screen === "adminWaiting" && /promote/.test(text)) { setNotice("The selected waiting request has been promoted in the prototype."); return; }
    if (screen === "adminWaiting" && /remove/.test(text)) { setNotice("The selected waiting request has been removed in the prototype."); return; }
    if (/add project/.test(text)) return navigate("manualProject");
    if (/continue/.test(text) && screen === "studentDetails") {
      if (!student.name.trim() || !student.usn.trim()) {
        setOverlay({ title: "Student details required", body: "Please enter your name and USN to continue.", id: "student-form" });
      } else navigate("project");
    }
  }, [navigate, screen, student, finishBooking, openOverlay]);

  const CurrentScreen = SCREENS[screen] || MelioraHomepage;
  const title = useMemo(() => ({
    home: "Meliora", dashboard: "Student dashboard", studentDetails: "Student details",
    project: "Project selection", manualProject: "New project", pc: "PC selection",
    schedule: "Date and time", summary: "Booking summary", confirmation: "Booking confirmed",
    bookings: "My bookings", qr: "QR access", history: "Session history", waiting: "Waiting list",
    myReports: "My reports", notifications: "Notifications",
    report: "Submit a report", admin: "Admin dashboard",
    adminBookings: "Admin bookings", adminPcs: "PC management", waiting: "Waiting list",
    adminWaiting: "Admin waiting list", adminBookingManagement: "Admin booking management",
    adminPcOverview: "PC inventory overview", adminReports: "Reports and complaints",
    adminLabManagement: "Lab management", reportDetails: "Report details",
  }[screen] || "Meliora"), [screen]);

  return (
    <main className="meliora-figma-app" aria-label={title} onClickCapture={handleClick}>
      <div className="meliora-figma-stage">
        <CurrentScreen />
      </div>
      {notice && <div className="meliora-toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
      {overlay && (
        <div className="meliora-overlay-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOverlay(null); }}>
          <section className="meliora-dialog" role="dialog" aria-modal="true" aria-labelledby="meliora-dialog-title">
            <button className="meliora-dialog-close" onClick={() => setOverlay(null)} aria-label="Close">×</button>
            <p className="meliora-dialog-kicker">MELIORA / PROTOTYPE ACTION</p>
            <h2 id="meliora-dialog-title">{overlay.title}</h2>
            <p>{overlay.body}</p>
            {overlay.id === "student-form" && (
              <div className="meliora-dialog-fields">
                <label>Student name<input value={student.name} onChange={(e) => setStudent((s) => ({ ...s, name: e.target.value }))} placeholder="Enter full name" /></label>
                <label>USN / Student ID<input value={student.usn} onChange={(e) => setStudent((s) => ({ ...s, usn: e.target.value.toUpperCase() }))} placeholder="e.g. 1VE25CS075" /></label>
                <label>Department<input value={student.department} onChange={(e) => setStudent((s) => ({ ...s, department: e.target.value }))} /></label>
              </div>
            )}
            {overlay.id === "project-form" && (
              <div className="meliora-dialog-fields">
                <label>Project name<input value={projectDraft.name} onChange={(e) => setProjectDraft((p) => ({ ...p, name: e.target.value }))} placeholder="Enter project name" /></label>
                <label>Description<input value={projectDraft.description} onChange={(e) => setProjectDraft((p) => ({ ...p, description: e.target.value }))} placeholder="What are you building?" /></label>
                <label>Deadline<input type="date" value={projectDraft.deadline} onChange={(e) => setProjectDraft((p) => ({ ...p, deadline: e.target.value }))} /></label>
              </div>
            )}
            {overlay.id === "purpose-form" && (
              <div className="meliora-dialog-fields">
                <label>Session purpose<input value={booking.purpose} onChange={(e) => setBooking((b) => ({ ...b, purpose: e.target.value }))} placeholder="What will you work on?" /></label>
              </div>
            )}
            {overlay.id === "386:4117" && (
              <div className="meliora-qr-preview">
                <QRCodeSVG value={savedBookings[0]?.sessionToken || "MELIORA-DEMO-QR"} size={190} level="H" includeMargin />
                <small>{savedBookings[0]?.id || "DEMO SESSION"} · {savedBookings[0]?.status || "Preview"}</small>
              </div>
            )}
            <div className="meliora-dialog-actions">
              <button className="meliora-secondary" onClick={() => setOverlay(null)}>Close</button>
              {overlay.id === "student-form" && <button className="meliora-primary" onClick={() => { if (student.name.trim() && student.usn.trim()) { setOverlay(null); navigate("project"); } }}>Save & continue</button>}
              {overlay.id === "project-form" && <button className="meliora-primary" onClick={() => { if (projectDraft.name.trim()) { setProject(projectDraft.name.trim()); setOverlay(null); setNotice("Project details saved."); } }}>Save project</button>}
              {overlay.id === "purpose-form" && <button className="meliora-primary" onClick={() => setOverlay(null)}>Save purpose</button>}
              {overlay.id === "386:4071" && <button className="meliora-primary" onClick={() => setOverlay(null)}>Done</button>}
              {overlay.id === "386:4117" && <button className="meliora-primary" onClick={() => setOverlay(null)}>Close QR preview</button>}
              {overlay.id === "568:3744" && <button className="meliora-primary" onClick={() => { setSavedBookings((items) => items.map((item, index) => index === 0 ? { ...item, status: "Cancelled" } : item)); setOverlay(null); setNotice("The latest reservation was cancelled in this browser."); }}>Confirm cancellation</button>}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
