import { useState, useEffect } from "react";

// ─── Theme Context ────────────────────────────────────────────────────────────
const THEMES = {
  light: {
    bg: "#F8F7F4", card: "#FFFFFF", sidebar: "#1A1A2E", sidebarText: "#E8E8F0",
    sidebarAccent: "#4F46E5", text: "#1A1A2E", textMuted: "#6B7280",
    border: "#E5E7EB", accent: "#4F46E5", accentLight: "#EEF2FF",
    success: "#059669", successLight: "#D1FAE5", danger: "#DC2626", dangerLight: "#FEE2E2",
    warning: "#D97706", warningLight: "#FEF3C7", info: "#0284C7", infoLight: "#E0F2FE",
    input: "#FFFFFF", inputBorder: "#D1D5DB", tableHead: "#F9FAFB",
  },
  dark: {
    bg: "#0F0F1A", card: "#1C1C2E", sidebar: "#0A0A14", sidebarText: "#C8C8E0",
    sidebarAccent: "#818CF8", text: "#E8E8F0", textMuted: "#9CA3AF",
    border: "#2D2D45", accent: "#818CF8", accentLight: "#1E1B4B",
    success: "#34D399", successLight: "#064E3B", danger: "#F87171", dangerLight: "#450A0A",
    warning: "#FBBF24", warningLight: "#451A03", info: "#38BDF8", infoLight: "#0C2D48",
    input: "#1C1C2E", inputBorder: "#3D3D5C", tableHead: "#16162A",
  },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_STUDENTS = [
  {
    id: 1, name: "Arjun Krishnamurthy", rollNo: "22CS001", dept: "Computer Science",
    year: 4, cgpa: 9.2, email: "arjun.k@univ.edu", phone: "9876543210",
    skills: ["React", "Node.js", "Python", "Machine Learning"],
    projects: [
      { title: "AI Resume Screener", desc: "ML-based resume screening tool using NLP", repo: "https://github.com/arjun/ai-screener", tech: ["Python", "TensorFlow", "Flask"] },
      { title: "Campus Connect", desc: "Social platform for university students", repo: "https://github.com/arjun/campus-connect", tech: ["React", "Node.js", "MongoDB"] }
    ],
    offers: [{ company: "Google India", role: "SDE Intern", ctc: 1800000, status: "accepted" }],
    avatar: "AK", placed: true, linkedin: "linkedin.com/in/arjun-k"
  },
  {
    id: 2, name: "Priya Subramaniam", rollNo: "22CS002", dept: "Computer Science",
    year: 4, cgpa: 8.9, email: "priya.s@univ.edu", phone: "9876543211",
    skills: ["Java", "Spring Boot", "AWS", "Docker"],
    projects: [
      { title: "Smart Inventory", desc: "IoT-based inventory management system", repo: "https://github.com/priya/smart-inventory", tech: ["Java", "Spring Boot", "AWS IoT"] }
    ],
    offers: [{ company: "Infosys", role: "Systems Engineer", ctc: 650000, status: "accepted" }],
    avatar: "PS", placed: true, linkedin: "linkedin.com/in/priya-s"
  },
  {
    id: 3, name: "Rohit Venkataraman", rollNo: "22EC003", dept: "Electronics & Communication",
    year: 4, cgpa: 8.1, email: "rohit.v@univ.edu", phone: "9876543212",
    skills: ["Embedded C", "VLSI", "MATLAB", "Arduino"],
    projects: [
      { title: "Smart Home Controller", desc: "Raspberry Pi based home automation", repo: "https://github.com/rohit/smart-home", tech: ["Python", "MQTT", "Raspberry Pi"] }
    ],
    offers: [],
    avatar: "RV", placed: false, linkedin: ""
  },
  {
    id: 4, name: "Kavitha Natarajan", rollNo: "22CS004", dept: "Computer Science",
    year: 3, cgpa: 9.5, email: "kavitha.n@univ.edu", phone: "9876543213",
    skills: ["Data Science", "Python", "SQL", "Power BI", "Tableau"],
    projects: [
      { title: "Chennai Traffic Predictor", desc: "ML model to predict traffic patterns", repo: "https://github.com/kavitha/traffic-ml", tech: ["Python", "Scikit-learn", "Streamlit"] },
      { title: "Student Performance Analytics", desc: "Dashboard for tracking academic performance", repo: "https://github.com/kavitha/student-analytics", tech: ["Python", "Pandas", "Plotly"] }
    ],
    offers: [{ company: "Amazon India", role: "Data Analyst Intern", ctc: 1200000, status: "accepted" }, { company: "Wipro", role: "Data Engineer", ctc: 700000, status: "rejected" }],
    avatar: "KN", placed: true, linkedin: "linkedin.com/in/kavitha-n"
  },
  {
    id: 5, name: "Sathish Murugesan", rollNo: "22ME005", dept: "Mechanical Engineering",
    year: 4, cgpa: 7.8, email: "sathish.m@univ.edu", phone: "9876543214",
    skills: ["AutoCAD", "SolidWorks", "ANSYS", "3D Printing"],
    projects: [
      { title: "Drone Frame Design", desc: "Optimized carbon fiber drone frame using FEA", repo: "", tech: ["SolidWorks", "ANSYS"] }
    ],
    offers: [{ company: "Tata Motors", role: "Design Engineer", ctc: 550000, status: "pending" }],
    avatar: "SM", placed: false, linkedin: ""
  },
  {
    id: 6, name: "Deepika Ramasamy", rollNo: "22IT006", dept: "Information Technology",
    year: 4, cgpa: 8.6, email: "deepika.r@univ.edu", phone: "9876543215",
    skills: ["UI/UX", "Figma", "React", "CSS", "JavaScript"],
    projects: [
      { title: "HealthTrack App", desc: "Mobile-first health monitoring UI/UX", repo: "https://github.com/deepika/healthtrack", tech: ["React Native", "Figma"] }
    ],
    offers: [{ company: "Zoho Corporation", role: "UI Engineer", ctc: 900000, status: "accepted" }],
    avatar: "DR", placed: true, linkedin: "linkedin.com/in/deepika-r"
  },
];

const COMPANIES = [
  { id: 1, name: "Google India", sector: "Technology", location: "Bengaluru", package: { min: 1800000, max: 3500000 }, roles: ["SDE", "Data Scientist", "Product Manager"], hired: 3, status: "active", logo: "G", color: "#4285F4" },
  { id: 2, name: "Amazon India", sector: "E-Commerce / Cloud", location: "Hyderabad", package: { min: 1200000, max: 2800000 }, roles: ["SDE", "Data Analyst", "Cloud Architect"], hired: 5, status: "active", logo: "A", color: "#FF9900" },
  { id: 3, name: "Infosys", sector: "IT Services", location: "Pune / Chennai", package: { min: 650000, max: 900000 }, roles: ["Systems Engineer", "Technology Analyst"], hired: 12, status: "completed", logo: "I", color: "#007CC3" },
  { id: 4, name: "Zoho Corporation", sector: "SaaS", location: "Chennai", package: { min: 700000, max: 1400000 }, roles: ["UI Engineer", "Backend Developer"], hired: 4, status: "active", logo: "Z", color: "#E42527" },
  { id: 5, name: "Tata Consultancy Services", sector: "IT Services", location: "Pan India", package: { min: 600000, max: 850000 }, roles: ["Engineer Trainee", "Associate"], hired: 8, status: "active", logo: "T", color: "#0052CC" },
  { id: 6, name: "Tata Motors", sector: "Automotive", location: "Pune", package: { min: 450000, max: 750000 }, roles: ["Design Engineer", "Product Engineer"], hired: 2, status: "active", logo: "TM", color: "#003399" },
];

const TRENDING_JOBS = [
  { id: 1, title: "Full Stack Developer", company: "Razorpay", location: "Bengaluru (Hybrid)", ctc: 2200000, skills: ["React", "Node.js", "MongoDB", "Docker"], type: "Full-time", posted: "2h ago", hot: true },
  { id: 2, title: "Machine Learning Engineer", company: "Swiggy", location: "Bengaluru (Remote)", ctc: 2800000, skills: ["Python", "TensorFlow", "MLOps", "AWS"], type: "Full-time", posted: "5h ago", hot: true },
  { id: 3, title: "Data Analyst Intern", company: "Freshworks", location: "Chennai", ctc: 800000, skills: ["SQL", "Python", "Tableau", "Excel"], type: "Internship", posted: "1d ago", hot: false },
  { id: 4, title: "UI/UX Designer", company: "Meesho", location: "Bengaluru (Hybrid)", ctc: 1500000, skills: ["Figma", "UI/UX", "React", "CSS"], type: "Full-time", posted: "3h ago", hot: true },
  { id: 5, title: "Java Backend Engineer", company: "PhonePe", location: "Bengaluru", ctc: 1900000, skills: ["Java", "Spring Boot", "Kafka", "MySQL"], type: "Full-time", posted: "1d ago", hot: false },
  { id: 6, title: "DevOps Engineer", company: "Ola Electric", location: "Bengaluru", ctc: 1600000, skills: ["Docker", "AWS", "Kubernetes", "CI/CD"], type: "Full-time", posted: "6h ago", hot: false },
  { id: 7, title: "Embedded Systems Engineer", company: "Bosch India", location: "Coimbatore", ctc: 700000, skills: ["Embedded C", "RTOS", "CAN", "Arduino"], type: "Full-time", posted: "2d ago", hot: false },
  { id: 8, title: "Product Analyst", company: "Zomato", location: "Gurugram (Hybrid)", ctc: 1700000, skills: ["SQL", "Data Science", "Python", "Power BI"], type: "Full-time", posted: "12h ago", hot: true },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const fmtLPA = (n) => `₹${(n / 100000).toFixed(1)} LPA`;
const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
const avatarColor = (name) => {
  const colors = ["#4F46E5", "#7C3AED", "#DB2777", "#DC2626", "#D97706", "#059669", "#0284C7", "#0891B2"];
  return colors[name.charCodeAt(0) % colors.length];
};

// ─── Components ───────────────────────────────────────────────────────────────
const Avatar = ({ name, size = 40 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", background: avatarColor(name),
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontWeight: 600, fontSize: size * 0.35, flexShrink: 0,
    letterSpacing: "0.05em", fontFamily: "'DM Sans', sans-serif"
  }}>
    {initials(name)}
  </div>
);

const Badge = ({ label, color, bg }) => (
  <span style={{ background: bg, color, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
);

const StatCard = ({ label, value, sub, accent, t }) => (
  <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "18px 20px", borderLeft: `4px solid ${accent}` }}>
    <div style={{ fontSize: 13, color: t.textMuted, marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: t.text, fontFamily: "'DM Sans', sans-serif" }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: t.textMuted, marginTop: 4 }}>{sub}</div>}
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [portal, setPortal] = useState("landing");
  const [theme, setTheme] = useState("light");
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [companies] = useState(COMPANIES);
  const [adminTab, setAdminTab] = useState("dashboard");
  const [studentView, setStudentView] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [addingStudent, setAddingStudent] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [prefs, setPrefs] = useState({
    emailNotifications: true, smsAlerts: false, autoSave: true,
    compactView: false, showCGPA: true, currency: "INR", language: "en",
    placementGoal: 85
  });

  const t = THEMES[theme];

  // Logged-in student (simulate as Kavitha for demo)
  const loggedStudent = students.find(s => s.id === 4);

  const totalPlaced = students.filter(s => s.placed).length;
  const totalOffers = students.reduce((a, s) => a + s.offers.length, 0);
  const avgCTC = students.filter(s => s.offers.length > 0)
    .flatMap(s => s.offers.filter(o => o.status === "accepted").map(o => o.ctc))
    .reduce((a, b, _, arr) => a + b / arr.length, 0);

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ── Landing ────────────────────────────────────────────────────────────────
  if (portal === "landing") {
    return (
      <div style={{ minHeight: "100vh", background: theme === "light" ? "linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)" : "#0A0A14", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, fontFamily: "'DM Sans', sans-serif" }}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Fraunces:wght@300;700;900&display=swap" rel="stylesheet" />
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg, #4F46E5, #7C3AED)", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 32 }}>🎓</span>
          </div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 48, fontWeight: 900, color: "#fff", margin: "0 0 12px", letterSpacing: "-1px" }}>PlaceWise</h1>
          <p style={{ color: "#94A3B8", fontSize: 18, margin: 0 }}>University Placement Management Portal</p>
        </div>

        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { icon: "🛡️", title: "Admin Portal", desc: "Manage students, companies & placements", portal: "admin", gradient: "linear-gradient(135deg, #4F46E5, #7C3AED)" },
            { icon: "👤", title: "Student Portal", desc: "Track your placement journey & explore jobs", portal: "student", gradient: "linear-gradient(135deg, #0284C7, #0891B2)" },
          ].map(card => (
            <div key={card.portal} onClick={() => { setPortal(card.portal); setAdminTab("dashboard"); }}
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "36px 40px", width: 280, cursor: "pointer", transition: "all 0.2s", backdropFilter: "blur(10px)", textAlign: "center" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, background: card.gradient, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{card.icon}</div>
              <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>{card.title}</h3>
              <p style={{ color: "#94A3B8", fontSize: 14, margin: 0 }}>{card.desc}</p>
            </div>
          ))}
        </div>

        <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")} style={{ marginTop: 40, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "8px 20px", color: "#94A3B8", cursor: "pointer", fontSize: 13 }}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>
    );
  }

  // ── Layout wrapper ─────────────────────────────────────────────────────────
  const navItems = portal === "admin"
    ? [
        { id: "dashboard", icon: "📊", label: "Dashboard" },
        { id: "students", icon: "🎓", label: "Students" },
        { id: "companies", icon: "🏢", label: "Companies" },
        { id: "offers", icon: "💼", label: "Offer Details" },
        { id: "preferences", icon: "⚙️", label: "Preferences" },
      ]
    : [
        { id: "home", icon: "🏠", label: "Home" },
        { id: "jobs", icon: "🔍", label: "Explore Jobs" },
        { id: "profile", icon: "👤", label: "My Profile" },
        { id: "applications", icon: "📋", label: "Applications" },
      ];

  const [activeTab, setActiveTabState] = useState(portal === "admin" ? "dashboard" : "home");
  const setActiveTab = portal === "admin" ? setAdminTab : setActiveTabState;
  const currentTab = portal === "admin" ? adminTab : activeTab;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: t.bg, fontFamily: "'DM Sans', sans-serif", color: t.text }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Fraunces:wght@300;700;900&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <div style={{ width: 240, background: t.sidebar, display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 100, overflowY: "auto" }}>
        <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #4F46E5, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎓</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, fontFamily: "'Fraunces', serif" }}>PlaceWise</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1 }}>{portal === "admin" ? "Admin Portal" : "Student Portal"}</div>
            </div>
          </div>
        </div>

        {portal === "student" && loggedStudent && (
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar name={loggedStudent.name} size={36} />
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{loggedStudent.name.split(" ")[0]}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{loggedStudent.rollNo}</div>
            </div>
          </div>
        )}

        <nav style={{ flex: 1, padding: "12px 12px" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 2, textAlign: "left", transition: "all 0.15s",
                background: currentTab === item.id ? "rgba(79,70,229,0.3)" : "transparent",
                color: currentTab === item.id ? "#C4B5FD" : "rgba(255,255,255,0.55)",
                fontWeight: currentTab === item.id ? 600 : 400, fontSize: 14,
              }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
              {currentTab === item.id && <div style={{ marginLeft: "auto", width: 3, height: 16, borderRadius: 2, background: "#4F46E5" }} />}
            </button>
          ))}
        </nav>

        <div style={{ padding: "12px 12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
            style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "none", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)", cursor: "pointer", fontSize: 13, textAlign: "left", display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            {theme === "light" ? "🌙" : "☀️"} {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
          <button onClick={() => setPortal("landing")}
            style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "none", background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
            ← Back to Home
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ marginLeft: 240, flex: 1, overflowY: "auto" }}>
        {portal === "admin" ? (
          <AdminContent tab={adminTab} setTab={setAdminTab} t={t} students={filteredStudents} allStudents={students} setStudents={setStudents}
            companies={companies} searchQuery={searchQuery} setSearchQuery={setSearchQuery}
            editingStudent={editingStudent} setEditingStudent={setEditingStudent}
            addingStudent={addingStudent} setAddingStudent={setAddingStudent}
            prefs={prefs} setPrefs={setPrefs} theme={theme}
            totalPlaced={totalPlaced} totalOffers={totalOffers} avgCTC={avgCTC}
          />
        ) : (
          <StudentContent tab={activeTab} setTab={setActiveTabState} t={t} student={loggedStudent} allJobs={TRENDING_JOBS} />
        )}
      </div>

      {/* Edit Student Modal */}
      {editingStudent && (
        <EditStudentModal student={editingStudent} t={t}
          onSave={(updated) => {
            setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
            setEditingStudent(null);
          }}
          onClose={() => setEditingStudent(null)}
        />
      )}
    </div>
  );
}

// ─── Admin Content ─────────────────────────────────────────────────────────────
function AdminContent({ tab, setTab, t, students, allStudents, setStudents, companies, searchQuery, setSearchQuery, editingStudent, setEditingStudent, addingStudent, setAddingStudent, prefs, setPrefs, theme, totalPlaced, totalOffers, avgCTC }) {

  if (tab === "dashboard") return <AdminDashboard t={t} students={allStudents} companies={companies} totalPlaced={totalPlaced} totalOffers={totalOffers} avgCTC={avgCTC} setTab={setTab} />;
  if (tab === "students") return <AdminStudents t={t} students={students} allStudents={allStudents} setStudents={setStudents} searchQuery={searchQuery} setSearchQuery={setSearchQuery} setEditingStudent={setEditingStudent} />;
  if (tab === "companies") return <AdminCompanies t={t} companies={companies} />;
  if (tab === "offers") return <AdminOffers t={t} students={allStudents} />;
  if (tab === "preferences") return <AdminPreferences t={t} prefs={prefs} setPrefs={setPrefs} theme={theme} />;
  return null;
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard({ t, students, companies, totalPlaced, totalOffers, avgCTC, setTab }) {
  const deptData = ["Computer Science", "Electronics & Communication", "Information Technology", "Mechanical Engineering"].map(dept => ({
    dept: dept.replace("Electronics & Communication", "ECE").replace("Computer Science", "CSE").replace("Information Technology", "IT").replace("Mechanical Engineering", "Mech"),
    count: students.filter(s => s.dept === dept).length,
    placed: students.filter(s => s.dept === dept && s.placed).length,
  }));

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>Dashboard</h1>
        <p style={{ color: t.textMuted, margin: 0 }}>Placement season 2024–25 overview</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Students" value={students.length} sub="Registered this year" accent="#4F46E5" t={t} />
        <StatCard label="Students Placed" value={totalPlaced} sub={`${Math.round(totalPlaced / students.length * 100)}% placement rate`} accent="#059669" t={t} />
        <StatCard label="Total Offers" value={totalOffers} sub="Including multiple offers" accent="#0284C7" t={t} />
        <StatCard label="Avg. CTC" value={fmtLPA(avgCTC || 0)} sub="Across accepted offers" accent="#D97706" t={t} />
      </div>

      {/* Dept breakdown + Company activity */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: t.text }}>Department-wise Placement</h3>
          {deptData.map((d, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                <span style={{ color: t.text, fontWeight: 500 }}>{d.dept}</span>
                <span style={{ color: t.textMuted }}>{d.placed}/{d.count}</span>
              </div>
              <div style={{ height: 8, background: t.bg, borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${d.count ? (d.placed / d.count * 100) : 0}%`, background: "linear-gradient(90deg, #4F46E5, #7C3AED)", borderRadius: 4, transition: "width 0.6s" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>Active Company Collaborations</h3>
          {companies.filter(c => c.status === "active").slice(0, 4).map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${t.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: c.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: c.color }}>{c.logo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: t.text }}>{c.name}</div>
                <div style={{ fontSize: 12, color: t.textMuted }}>{c.sector}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{fmtLPA(c.package.min)}–{fmtLPA(c.package.max)}</div>
                <div style={{ fontSize: 11, color: t.textMuted }}>{c.hired} hired</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent offers */}
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: t.text }}>Recent Offer Activity</h3>
          <button onClick={() => setTab("offers")} style={{ background: t.accentLight, color: t.accent, border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>View All</button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: t.tableHead }}>
                {["Student", "Company", "Role", "CTC", "Status"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: t.textMuted, fontWeight: 600, borderBottom: `1px solid ${t.border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.filter(s => s.offers.length > 0).flatMap(s => s.offers.map((o, i) => ({ ...o, student: s, key: `${s.id}-${i}` }))).slice(0, 6).map(row => (
                <tr key={row.key} style={{ borderBottom: `1px solid ${t.border}` }}>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={row.student.name} size={28} />
                      <div>
                        <div style={{ fontWeight: 600, color: t.text, fontSize: 13 }}>{row.student.name}</div>
                        <div style={{ color: t.textMuted, fontSize: 11 }}>{row.student.rollNo}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 14px", color: t.text }}>{row.company}</td>
                  <td style={{ padding: "12px 14px", color: t.textMuted }}>{row.role}</td>
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: t.text }}>{fmtLPA(row.ctc)}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{
                      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                      background: row.status === "accepted" ? t.successLight : row.status === "pending" ? t.warningLight : t.dangerLight,
                      color: row.status === "accepted" ? t.success : row.status === "pending" ? t.warning : t.danger,
                    }}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Students ────────────────────────────────────────────────────────────
function AdminStudents({ t, students, allStudents, setStudents, searchQuery, setSearchQuery, setEditingStudent }) {
  const [viewStudent, setViewStudent] = useState(null);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>Student Directory</h1>
          <p style={{ color: t.textMuted, margin: 0 }}>{students.length} students found</p>
        </div>
        <button onClick={() => {
          const newStudent = { id: Date.now(), name: "", rollNo: "", dept: "Computer Science", year: 1, cgpa: 0, email: "", phone: "", skills: [], projects: [], offers: [], avatar: "", placed: false, linkedin: "" };
          setEditingStudent(newStudent);
        }} style={{ background: t.accent, color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
          + Add Student
        </button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          placeholder="🔍  Search by name, roll no, department..."
          style={{ width: "100%", padding: "10px 16px", borderRadius: 10, border: `1px solid ${t.inputBorder}`, background: t.input, color: t.text, fontSize: 14, boxSizing: "border-box", outline: "none" }}
        />
      </div>

      {/* Student Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
        {students.map(student => (
          <div key={student.id} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 20, transition: "all 0.15s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar name={student.name} size={44} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: t.text, fontFamily: "'Fraunces', serif" }}>{student.name}</div>
                  <div style={{ fontSize: 12, color: t.textMuted }}>{student.rollNo} · {student.dept.split(" ")[0]}</div>
                </div>
              </div>
              <span style={{
                padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: student.placed ? t.successLight : t.warningLight,
                color: student.placed ? t.success : t.warning,
              }}>{student.placed ? "Placed" : "Seeking"}</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14, fontSize: 12 }}>
              <div style={{ background: t.bg, borderRadius: 8, padding: "8px 10px" }}>
                <div style={{ color: t.textMuted }}>CGPA</div>
                <div style={{ fontWeight: 700, color: t.text, fontSize: 16 }}>{student.cgpa}</div>
              </div>
              <div style={{ background: t.bg, borderRadius: 8, padding: "8px 10px" }}>
                <div style={{ color: t.textMuted }}>Year</div>
                <div style={{ fontWeight: 700, color: t.text, fontSize: 16 }}>{student.year}rd Year</div>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: t.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Top Skills</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {student.skills.slice(0, 3).map(sk => (
                  <span key={sk} style={{ background: t.accentLight, color: t.accent, padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 500 }}>{sk}</span>
                ))}
                {student.skills.length > 3 && <span style={{ color: t.textMuted, fontSize: 11 }}>+{student.skills.length - 3}</span>}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setViewStudent(student)} style={{ flex: 1, padding: "7px 0", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 8, cursor: "pointer", color: t.text, fontSize: 13, fontWeight: 500 }}>View</button>
              <button onClick={() => setEditingStudent({ ...student })} style={{ flex: 1, padding: "7px 0", background: t.accentLight, border: "none", borderRadius: 8, cursor: "pointer", color: t.accent, fontSize: 13, fontWeight: 600 }}>Edit</button>
              <button onClick={() => { if (window.confirm(`Delete ${student.name}?`)) setStudents(prev => prev.filter(s => s.id !== student.id)); }}
                style={{ padding: "7px 12px", background: t.dangerLight, border: "none", borderRadius: 8, cursor: "pointer", color: t.danger, fontSize: 13 }}>🗑</button>
            </div>
          </div>
        ))}
      </div>

      {/* Student Detail Modal */}
      {viewStudent && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: 20 }} onClick={() => setViewStudent(null)}>
          <div style={{ background: t.card, borderRadius: 20, padding: 32, maxWidth: 620, width: "100%", maxHeight: "85vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Avatar name={viewStudent.name} size={56} />
                <div>
                  <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, margin: "0 0 4px", color: t.text }}>{viewStudent.name}</h2>
                  <div style={{ color: t.textMuted, fontSize: 13 }}>{viewStudent.rollNo} · {viewStudent.dept} · Year {viewStudent.year}</div>
                </div>
              </div>
              <button onClick={() => setViewStudent(null)} style={{ background: t.bg, border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: t.textMuted, fontSize: 18 }}>×</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[["Email", viewStudent.email], ["Phone", viewStudent.phone], ["CGPA", viewStudent.cgpa], ["LinkedIn", viewStudent.linkedin || "—"]].map(([k, v]) => (
                <div key={k} style={{ background: t.bg, borderRadius: 10, padding: "10px 14px" }}>
                  <div style={{ fontSize: 11, color: t.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{k}</div>
                  <div style={{ fontSize: 13, color: t.text, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: "0 0 10px" }}>Skills</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {viewStudent.skills.map(sk => <span key={sk} style={{ background: t.accentLight, color: t.accent, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{sk}</span>)}
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: "0 0 10px" }}>Projects</h4>
              {viewStudent.projects.map((p, i) => (
                <div key={i} style={{ background: t.bg, borderRadius: 10, padding: "12px 14px", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div style={{ fontWeight: 600, color: t.text, fontSize: 14 }}>{p.title}</div>
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ color: t.accent, fontSize: 11, fontWeight: 600, textDecoration: "none", background: t.accentLight, padding: "3px 10px", borderRadius: 6 }}>View Code →</a>}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 8 }}>{p.desc}</div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {p.tech.map(tech => <span key={tech} style={{ background: t.tableHead, color: t.textMuted, padding: "2px 7px", borderRadius: 4, fontSize: 11 }}>{tech}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: "0 0 10px" }}>Offer History</h4>
              {viewStudent.offers.length === 0
                ? <div style={{ color: t.textMuted, fontSize: 13 }}>No offers yet</div>
                : viewStudent.offers.map((o, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: t.bg, borderRadius: 10, marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 600, color: t.text, fontSize: 13 }}>{o.company}</div>
                      <div style={{ color: t.textMuted, fontSize: 12 }}>{o.role}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, color: t.text }}>{fmtLPA(o.ctc)}</div>
                      <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600, background: o.status === "accepted" ? t.successLight : o.status === "pending" ? t.warningLight : t.dangerLight, color: o.status === "accepted" ? t.success : o.status === "pending" ? t.warning : t.danger }}>{o.status}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Admin Companies ──────────────────────────────────────────────────────────
function AdminCompanies({ t, companies }) {
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>Company Collaborations</h1>
        <p style={{ color: t.textMuted, margin: 0 }}>{companies.length} partner companies</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {companies.map(c => (
          <div key={c.id} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, borderTop: `4px solid ${c.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: c.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: c.color }}>{c.logo}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: t.text, fontFamily: "'Fraunces', serif" }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: t.textMuted }}>{c.sector}</div>
                </div>
              </div>
              <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: c.status === "active" ? t.successLight : t.infoLight, color: c.status === "active" ? t.success : t.info }}>{c.status}</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
              <div style={{ background: t.bg, borderRadius: 8, padding: "8px 10px", fontSize: 12 }}>
                <div style={{ color: t.textMuted }}>Min CTC</div>
                <div style={{ fontWeight: 700, color: t.text }}>{fmtLPA(c.package.min)}</div>
              </div>
              <div style={{ background: t.bg, borderRadius: 8, padding: "8px 10px", fontSize: 12 }}>
                <div style={{ color: t.textMuted }}>Max CTC</div>
                <div style={{ fontWeight: 700, color: t.text }}>{fmtLPA(c.package.max)}</div>
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: t.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Open Roles</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {c.roles.map(r => <span key={r} style={{ background: t.bg, color: t.textMuted, padding: "2px 8px", borderRadius: 6, fontSize: 11 }}>{r}</span>)}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${t.border}` }}>
              <span style={{ fontSize: 12, color: t.textMuted }}>📍 {c.location}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: t.success }}>{c.hired} students hired</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Admin Offers ─────────────────────────────────────────────────────────────
function AdminOffers({ t, students }) {
  const allOffers = students.flatMap(s => s.offers.map(o => ({ ...o, student: s })));
  const accepted = allOffers.filter(o => o.status === "accepted");
  const pending = allOffers.filter(o => o.status === "pending");
  const rejected = allOffers.filter(o => o.status === "rejected");
  const totalAccepted = accepted.reduce((a, o) => a + o.ctc, 0);
  const avgAccepted = accepted.length ? totalAccepted / accepted.length : 0;
  const highest = accepted.reduce((m, o) => o.ctc > m ? o.ctc : m, 0);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>Offer Details</h1>
        <p style={{ color: t.textMuted, margin: 0 }}>All placement offers in INR</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Offers" value={allOffers.length} accent="#4F46E5" t={t} />
        <StatCard label="Accepted" value={accepted.length} sub={`${fmt(totalAccepted)} total`} accent="#059669" t={t} />
        <StatCard label="Avg. Package" value={fmtLPA(avgAccepted)} accent="#0284C7" t={t} />
        <StatCard label="Highest Package" value={fmtLPA(highest)} accent="#D97706" t={t} />
      </div>

      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: t.tableHead }}>
                {["Student", "Roll No.", "Department", "Company", "Role", "CTC (Annual)", "CTC (Monthly)", "Status"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: t.textMuted, fontWeight: 600, borderBottom: `1px solid ${t.border}`, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allOffers.map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${t.border}` }}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={row.student.name} size={30} />
                      <span style={{ fontWeight: 600, color: t.text }}>{row.student.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", color: t.textMuted }}>{row.student.rollNo}</td>
                  <td style={{ padding: "12px 16px", color: t.textMuted }}>{row.student.dept.split(" ")[0]}</td>
                  <td style={{ padding: "12px 16px", color: t.text, fontWeight: 500 }}>{row.company}</td>
                  <td style={{ padding: "12px 16px", color: t.textMuted }}>{row.role}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 700, color: t.text }}>{fmt(row.ctc)}</td>
                  <td style={{ padding: "12px 16px", color: t.textMuted }}>{fmt(Math.round(row.ctc / 12))}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: row.status === "accepted" ? t.successLight : row.status === "pending" ? t.warningLight : t.dangerLight, color: row.status === "accepted" ? t.success : row.status === "pending" ? t.warning : t.danger }}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Preferences ────────────────────────────────────────────────────────
function AdminPreferences({ t, prefs, setPrefs, theme }) {
  const toggle = (key) => setPrefs(p => ({ ...p, [key]: !p[key] }));
  const set = (key, val) => setPrefs(p => ({ ...p, [key]: val }));
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const Toggle = ({ label, desc, pkey }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${t.border}` }}>
      <div>
        <div style={{ fontWeight: 500, color: t.text, fontSize: 14 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{desc}</div>}
      </div>
      <div onClick={() => toggle(pkey)} style={{ width: 44, height: 24, borderRadius: 12, background: prefs[pkey] ? t.accent : t.border, cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
        <div style={{ position: "absolute", top: 3, left: prefs[pkey] ? 23 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.2s" }} />
      </div>
    </div>
  );

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>System Preferences</h1>
        <p style={{ color: t.textMuted, margin: 0 }}>Customize the portal experience</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Notifications */}
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>🔔 Notifications</h3>
          <Toggle label="Email Notifications" desc="Receive placement updates via email" pkey="emailNotifications" />
          <Toggle label="SMS Alerts" desc="Critical alerts sent to registered phone" pkey="smsAlerts" />
          <Toggle label="Auto-save Data" desc="Automatically save changes as you type" pkey="autoSave" />
        </div>

        {/* Display */}
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>🖥️ Display</h3>
          <Toggle label="Compact View" desc="Show more data with reduced spacing" pkey="compactView" />
          <Toggle label="Show CGPA on Cards" desc="Display CGPA prominently on student cards" pkey="showCGPA" />
          <div style={{ paddingTop: 14 }}>
            <div style={{ fontWeight: 500, color: t.text, fontSize: 14, marginBottom: 8 }}>Language</div>
            <select value={prefs.language} onChange={e => set("language", e.target.value)}
              style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${t.inputBorder}`, background: t.input, color: t.text, fontSize: 13 }}>
              <option value="en">English</option>
              <option value="ta">Tamil</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>

        {/* Placement Goals */}
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>🎯 Placement Goals</h3>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
              <span style={{ color: t.textMuted }}>Target Placement Rate</span>
              <span style={{ fontWeight: 700, color: t.accent }}>{prefs.placementGoal}%</span>
            </div>
            <input type="range" min="50" max="100" step="5" value={prefs.placementGoal} onChange={e => set("placementGoal", +e.target.value)}
              style={{ width: "100%", accentColor: t.accent }} />
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontWeight: 500, color: t.text, fontSize: 14, marginBottom: 8 }}>Currency Display</div>
            <select value={prefs.currency} onChange={e => set("currency", e.target.value)}
              style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${t.inputBorder}`, background: t.input, color: t.text, fontSize: 13 }}>
              <option value="INR">INR (Indian Rupee ₹)</option>
              <option value="USD">USD ($) — display only</option>
            </select>
          </div>
        </div>

        {/* Security */}
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>🔐 Security & Access</h3>
          {[["Two-Factor Authentication", "Extra login security"], ["Session Timeout (30 min)", "Auto logout on inactivity"], ["Activity Logging", "Track admin actions"]].map(([label, desc], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 2 ? `1px solid ${t.border}` : "none" }}>
              <div>
                <div style={{ fontWeight: 500, color: t.text, fontSize: 14 }}>{label}</div>
                <div style={{ fontSize: 12, color: t.textMuted }}>{desc}</div>
              </div>
              <div style={{ width: 44, height: 24, borderRadius: 12, background: i === 0 ? t.accent : t.border, cursor: "pointer", position: "relative" }}>
                <div style={{ position: "absolute", top: 3, left: i === 0 ? 23 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 24, display: "flex", justifyContent: "flex-end" }}>
        <button onClick={handleSave} style={{ background: saved ? t.success : t.accent, color: "#fff", border: "none", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontWeight: 600, fontSize: 15, transition: "background 0.3s" }}>
          {saved ? "✓ Saved!" : "Save Preferences"}
        </button>
      </div>
    </div>
  );
}

// ─── Edit Student Modal ───────────────────────────────────────────────────────
function EditStudentModal({ student, t, onSave, onClose }) {
  const [form, setForm] = useState({ ...student, skills: student.skills.join(", "), projects: student.projects });
  const [skillsInput, setSkillsInput] = useState(student.skills.join(", "));

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const addProject = () => setForm(p => ({ ...p, projects: [...p.projects, { title: "", desc: "", repo: "", tech: [] }] }));
  const updateProject = (i, k, v) => setForm(p => ({ ...p, projects: p.projects.map((pr, idx) => idx === i ? { ...pr, [k]: v } : pr) }));
  const removeProject = (i) => setForm(p => ({ ...p, projects: p.projects.filter((_, idx) => idx !== i) }));

  const addOffer = () => setForm(p => ({ ...p, offers: [...(p.offers || []), { company: "", role: "", ctc: 0, status: "pending" }] }));
  const updateOffer = (i, k, v) => setForm(p => ({ ...p, offers: p.offers.map((o, idx) => idx === i ? { ...o, [k]: v } : o) }));

  const handleSave = () => {
    const saved = { ...form, skills: skillsInput.split(",").map(s => s.trim()).filter(Boolean), placed: (form.offers || []).some(o => o.status === "accepted") };
    onSave(saved);
  };

  const inputStyle = { width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${t.inputBorder}`, background: t.input, color: t.text, fontSize: 13, boxSizing: "border-box", outline: "none" };
  const labelStyle = { fontSize: 12, color: t.textMuted, marginBottom: 4, display: "block", fontWeight: 500 };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "flex-start", justifyContent: "center", zIndex: 300, padding: "30px 20px", overflowY: "auto" }}>
      <div style={{ background: t.card, borderRadius: 20, padding: 32, maxWidth: 680, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, margin: 0, color: t.text }}>{student.id ? "Edit Student" : "Add Student"}</h2>
          <button onClick={onClose} style={{ background: t.bg, border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: t.textMuted, fontSize: 18 }}>×</button>
        </div>

        {/* Basic Info */}
        <div style={{ marginBottom: 20 }}>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: "0 0 12px", paddingBottom: 8, borderBottom: `1px solid ${t.border}` }}>Basic Information</h4>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["Full Name", "name", "text"], ["Roll Number", "rollNo", "text"], ["Email", "email", "email"], ["Phone", "phone", "tel"], ["CGPA", "cgpa", "number"], ["Year", "year", "number"]].map(([label, key, type]) => (
              <div key={key}>
                <label style={labelStyle}>{label}</label>
                <input type={type} value={form[key] || ""} onChange={e => set(key, type === "number" ? +e.target.value : e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div>
              <label style={labelStyle}>Department</label>
              <select value={form.dept} onChange={e => set("dept", e.target.value)} style={inputStyle}>
                {["Computer Science", "Information Technology", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>LinkedIn Profile</label>
              <input value={form.linkedin || ""} onChange={e => set("linkedin", e.target.value)} style={inputStyle} placeholder="linkedin.com/in/..." />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div style={{ marginBottom: 20 }}>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: "0 0 12px", paddingBottom: 8, borderBottom: `1px solid ${t.border}` }}>Skills (comma-separated)</h4>
          <input value={skillsInput} onChange={e => setSkillsInput(e.target.value)} style={inputStyle} placeholder="React, Python, SQL, ..." />
        </div>

        {/* Projects */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${t.border}` }}>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: 0 }}>Projects</h4>
            <button onClick={addProject} style={{ background: t.accentLight, color: t.accent, border: "none", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Add Project</button>
          </div>
          {(form.projects || []).map((p, i) => (
            <div key={i} style={{ background: t.bg, borderRadius: 10, padding: 14, marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: t.text }}>Project {i + 1}</span>
                <button onClick={() => removeProject(i)} style={{ background: "none", border: "none", color: t.danger, cursor: "pointer", fontSize: 13 }}>Remove</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
                <div>
                  <label style={labelStyle}>Title</label>
                  <input value={p.title} onChange={e => updateProject(i, "title", e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>GitHub / Repo Link</label>
                  <input value={p.repo} onChange={e => updateProject(i, "repo", e.target.value)} style={inputStyle} placeholder="https://github.com/..." />
                </div>
              </div>
              <div style={{ marginBottom: 8 }}>
                <label style={labelStyle}>Description</label>
                <input value={p.desc} onChange={e => updateProject(i, "desc", e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Technologies (comma-separated)</label>
                <input value={Array.isArray(p.tech) ? p.tech.join(", ") : p.tech} onChange={e => updateProject(i, "tech", e.target.value.split(",").map(x => x.trim()).filter(Boolean))} style={inputStyle} />
              </div>
            </div>
          ))}
        </div>

        {/* Offers */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${t.border}` }}>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, margin: 0 }}>Offer Details (₹ INR)</h4>
            <button onClick={addOffer} style={{ background: t.successLight, color: t.success, border: "none", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Add Offer</button>
          </div>
          {(form.offers || []).map((o, i) => (
            <div key={i} style={{ background: t.bg, borderRadius: 10, padding: 14, marginBottom: 10 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                <div>
                  <label style={labelStyle}>Company</label>
                  <input value={o.company} onChange={e => updateOffer(i, "company", e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Role</label>
                  <input value={o.role} onChange={e => updateOffer(i, "role", e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>CTC (Annual ₹)</label>
                  <input type="number" value={o.ctc} onChange={e => updateOffer(i, "ctc", +e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Status</label>
                  <select value={o.status} onChange={e => updateOffer(i, "status", e.target.value)} style={inputStyle}>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, cursor: "pointer", color: t.text, fontSize: 14 }}>Cancel</button>
          <button onClick={handleSave} style={{ padding: "10px 24px", background: t.accent, border: "none", borderRadius: 10, cursor: "pointer", color: "#fff", fontSize: 14, fontWeight: 600 }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

// ─── Student Portal ───────────────────────────────────────────────────────────
function StudentContent({ tab, setTab, t, student, allJobs }) {
  const matchedJobs = allJobs.filter(j => j.skills.some(sk => student.skills.includes(sk)));
  const otherJobs = allJobs.filter(j => !j.skills.some(sk => student.skills.includes(sk)));

  if (tab === "home") return <StudentHome t={t} student={student} setTab={setTab} matchedJobs={matchedJobs} />;
  if (tab === "jobs") return <StudentJobs t={t} student={student} allJobs={allJobs} matchedJobs={matchedJobs} otherJobs={otherJobs} />;
  if (tab === "profile") return <StudentProfile t={t} student={student} />;
  if (tab === "applications") return <StudentApplications t={t} student={student} />;
  return null;
}

function StudentHome({ t, student, setTab, matchedJobs }) {
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28, background: `linear-gradient(135deg, #4F46E5, #7C3AED)`, borderRadius: 20, padding: "28px 32px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar name={student.name} size={56} />
          <div>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, margin: "0 0 4px" }}>Welcome back, {student.name.split(" ")[0]}!</h1>
            <p style={{ margin: 0, opacity: 0.8, fontSize: 14 }}>{student.dept} · Year {student.year} · CGPA {student.cgpa}</p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Applications Sent" value={student.offers.length} accent="#4F46E5" t={t} />
        <StatCard label="Offers Received" value={student.offers.filter(o => o.status !== "rejected").length} accent="#059669" t={t} />
        <StatCard label="Profile Match" value={`${Math.round(matchedJobs.length / 8 * 100)}%`} sub="Jobs matching your skills" accent="#0284C7" t={t} />
      </div>

      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: t.text }}>🔥 Jobs Matching Your Skills</h3>
          <button onClick={() => setTab("jobs")} style={{ background: t.accentLight, color: t.accent, border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>View All</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
          {matchedJobs.slice(0, 4).map(job => <JobCard key={job.id} job={job} t={t} student={student} compact />)}
        </div>
      </div>

      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: t.text }}>📊 Offer Summary</h3>
        {student.offers.length === 0
          ? <div style={{ textAlign: "center", padding: 24, color: t.textMuted }}>No offers yet. Start exploring jobs!</div>
          : student.offers.map((o, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${t.border}` }}>
              <div>
                <div style={{ fontWeight: 600, color: t.text }}>{o.company}</div>
                <div style={{ color: t.textMuted, fontSize: 12 }}>{o.role}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: t.text }}>{fmtLPA(o.ctc)}</div>
                <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600, background: o.status === "accepted" ? t.successLight : o.status === "pending" ? t.warningLight : t.dangerLight, color: o.status === "accepted" ? t.success : o.status === "pending" ? t.warning : t.danger }}>{o.status}</span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function JobCard({ job, t, compact = false }) {
  return (
    <div style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 12, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div>
          <div style={{ fontWeight: 700, color: t.text, fontSize: 14, marginBottom: 2 }}>{job.title}</div>
          <div style={{ color: t.textMuted, fontSize: 12 }}>{job.company} · {job.location}</div>
        </div>
        {job.hot && <span style={{ background: "#FEF3C7", color: "#D97706", padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700 }}>HOT</span>}
      </div>
      <div style={{ fontWeight: 700, color: t.accent, fontSize: 15, marginBottom: 10 }}>{fmtLPA(job.ctc)}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
        {job.skills.slice(0, 3).map(sk => <span key={sk} style={{ background: t.accentLight, color: t.accent, padding: "2px 7px", borderRadius: 6, fontSize: 10, fontWeight: 500 }}>{sk}</span>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: t.textMuted }}>{job.posted} · {job.type}</span>
        <button style={{ background: t.accent, color: "#fff", border: "none", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>Apply</button>
      </div>
    </div>
  );
}

function StudentJobs({ t, student, allJobs, matchedJobs, otherJobs }) {
  const [filter, setFilter] = useState("all");
  const displayed = filter === "matched" ? matchedJobs : filter === "trending" ? allJobs.filter(j => j.hot) : allJobs;

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 4px" }}>Explore Jobs</h1>
        <p style={{ color: t.textMuted, margin: 0 }}>Today's trending opportunities</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {[["all", "All Jobs"], ["matched", "Matched for You 🎯"], ["trending", "🔥 Trending"]].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: "8px 16px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.15s",
            background: filter === val ? t.accent : t.card, color: filter === val ? "#fff" : t.textMuted,
            boxShadow: filter === val ? "none" : `0 0 0 1px ${t.border}`
          }}>{label}</button>
        ))}
      </div>

      {filter === "matched" && (
        <div style={{ background: t.accentLight, border: `1px solid ${t.accent}40`, borderRadius: 12, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: t.accent, fontWeight: 500 }}>
          🎯 These {matchedJobs.length} jobs match your skills: {student.skills.slice(0, 3).join(", ")}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
        {displayed.map(job => <JobCard key={job.id} job={job} t={t} student={student} />)}
      </div>
    </div>
  );
}

function StudentProfile({ t, student }) {
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 24px" }}>My Profile</h1>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20 }}>
        <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, textAlign: "center", height: "fit-content" }}>
          <Avatar name={student.name} size={72} />
          <div style={{ marginTop: 16 }}>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: t.text, margin: "0 0 4px" }}>{student.name}</h2>
            <div style={{ color: t.textMuted, fontSize: 13 }}>{student.rollNo}</div>
            <div style={{ color: t.textMuted, fontSize: 13 }}>{student.dept}</div>
          </div>
          <div style={{ margin: "16px 0", paddingTop: 16, borderTop: `1px solid ${t.border}` }}>
            {[["Email", student.email], ["Phone", student.phone], ["Year", `Year ${student.year}`], ["CGPA", student.cgpa]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                <span style={{ color: t.textMuted }}>{k}</span>
                <span style={{ color: t.text, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          {student.placed && <span style={{ background: t.successLight, color: t.success, padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>✓ Placed</span>}
        </div>

        <div>
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, marginBottom: 16 }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 600, color: t.text }}>Technical Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {student.skills.map(sk => <span key={sk} style={{ background: t.accentLight, color: t.accent, padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 500 }}>{sk}</span>)}
            </div>
          </div>

          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, marginBottom: 16 }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 600, color: t.text }}>Projects</h3>
            {student.projects.map((p, i) => (
              <div key={i} style={{ border: `1px solid ${t.border}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{p.title}</div>
                  {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ color: t.accent, fontSize: 12, fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.01 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.31 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    View Code
                  </a>}
                </div>
                <p style={{ color: t.textMuted, fontSize: 13, margin: "0 0 8px" }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {p.tech.map(tech => <span key={tech} style={{ background: t.tableHead, color: t.textMuted, padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{tech}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentApplications({ t, student }) {
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 900, color: t.text, margin: "0 0 24px" }}>My Applications</h1>
      {student.offers.length === 0
        ? <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <div style={{ color: t.textMuted, fontSize: 14 }}>No applications yet. Start exploring jobs!</div>
        </div>
        : <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {student.offers.map((o, i) => (
            <div key={i} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17, color: t.text, fontFamily: "'Fraunces', serif" }}>{o.company}</div>
                <div style={{ color: t.textMuted, fontSize: 13, marginTop: 2 }}>{o.role}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, fontSize: 18, color: t.text }}>{fmtLPA(o.ctc)}</div>
                <div style={{ fontSize: 11, color: t.textMuted, marginBottom: 6 }}>{fmt(o.ctc)} per year</div>
                <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: o.status === "accepted" ? t.successLight : o.status === "pending" ? t.warningLight : t.dangerLight, color: o.status === "accepted" ? t.success : o.status === "pending" ? t.warning : t.danger }}>{o.status.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

// ─── Helpers (re-export for component use) ────────────────────────────────────
function fmtLPA(n) { return `₹${(n / 100000).toFixed(1)} LPA`; }
function fmt(n) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n); }
function initials(name) { return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(); }
function avatarColor(name) { const colors = ["#4F46E5", "#7C3AED", "#DB2777", "#DC2626", "#D97706", "#059669", "#0284C7", "#0891B2"]; return colors[name.charCodeAt(0) % colors.length]; }
function Avatar({ name, size = 40 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: avatarColor(name), display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: size * 0.35, flexShrink: 0, letterSpacing: "0.05em", fontFamily: "'DM Sans', sans-serif" }}>
      {initials(name)}
    </div>
  );
}
function StatCard({ label, value, sub, accent, t }) {
  return (
    <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "18px 20px", borderLeft: `4px solid ${accent}` }}>
      <div style={{ fontSize: 13, color: t.textMuted, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: t.text, fontFamily: "'DM Sans', sans-serif" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: t.textMuted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
