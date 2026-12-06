import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  indexedDBLocalPersistence
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  writeBatch,
  serverTimestamp,
  increment
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

const firebaseConfig = {
  projectId: "gold-rupa-trading-assets",
  appId: "1:1087275710079:web:14a733d53eb8a34b41714a",
  storageBucket: "gold-rupa-trading-assets.firebasestorage.app",
  apiKey: "AIzaSyAw3e4ypoECF_cyu7elOCh5TVKdlah7SVo",
  authDomain: "gold-rupa-trading-assets.firebaseapp.com",
  messagingSenderId: "1087275710079"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const PRIMARY_ADMIN_EMAIL = "mrahaman27@gmail.com";
const INVESTOR_LIST_SHEET_URL = "https://docs.google.com/spreadsheets/d/1R_fGxpedxN-EGkv4qW2HuvMqKdU7ni89RsJlWcEkTYA/edit?usp=sharing";
const BDT_TO_USD_RATE = 137;
const LANG_KEY = "gold_and_rupa_lang_v1";
const VIEW_KEY = "gold_and_rupa_view_v1";
const REPORT_TYPE_KEY = "gold_and_rupa_report_type_v1";
const PROFILE_CACHE_KEY = "gold_and_rupa_profile_cache_v1";
const LOGIN_SESSION_KEY = "grt_login_logged_uid";
const ADMIN_LOCK_SALT = "GRT-LOCK-2026:";
const ADMIN_LOCK_HASH = "3eb6de552409805ce46ea1c1ecacacad4aca1fdc33cab6b4fd9c79ba0c18de43";

setPersistence(auth, browserLocalPersistence).catch(() =>
  setPersistence(auth, indexedDBLocalPersistence).catch(() => {})
);

const I18N = {
  en: {
    authHeading: "Cloud Asset Portal",
    authSub: "Authorized investor & admin login only",
    tabSignIn: "INVESTOR LOGIN",
    tabFirstAdmin: "First-Time Admin Setup",
    lblEmail: "Email Address",
    lblPassword: "Password",
    lblFullName: "Admin Name",
    lblChoosePass: "Choose Password (min 6 chars)",
    btnSignIn: "Sign In to Cloud Vault",
    btnActivateAdmin: "Activate Primary Admin",
    bootstrapHint: "Primary Admin one-time setup for mrahaman27@gmail.com. Enter your name and choose a password (min 6 characters).",
    brandEyebrow: "TRADING ENTERPRISE",
    brandSub: "Cloud Asset Suite",
    btnRegister: "New Asset",
    btnNewShort: "New Asset",
    grpWorkspace: "WORKSPACE",
    grpDivisions: "TRADING DIVISIONS",
    grpSystem: "SYSTEM",
    navOverview: "Executive Overview",
    navRegistry: "Asset Registry",
    navMaint: "Maintenance & Care",
    navValuation: "Valuation & Analytics",
    navAdmin: "Admin Panel",
    navReports: "REPORTS",
    navInvestorEntry: "Investor Entry",
    navLocalBusiness: "LOCAL BUSINESS",
    actTicket: "Log Service Ticket",
    actCsv: "Export CSV Report",
    actBackup: "Cloud Backup JSON",
    btnSignOut: "Sign Out",
    vaultSynced: "Cloud Live Synced",
    heroBadge: "GOLD AND RUPA TRADING • LIVE CLOUD SYNC",
    heroTitle: "GOLD, RUPA AND OIL ASSET MANAGEMENT",
    heroDesc: "LET YOUR ASSET WORK FOR YOU",
    heroBtnBrowse: "Browse All Assets",
    heroBtnVal: "Depreciation Engine",
    chartValTitle: "Investment, Profit & Risk Fund Trajectory",
    chartValSub: "Monthly trend from Admin Executive Overview",
    chartDonutTitle: "Capital, Profit & Risk Fund Mix",
    chartDonutSub: "Executive overview ratio for selected month",
    recentTitle: "Monthly Executive Ledger",
    recentSub: "Admin-published monthly figures visible to all users",
    maintQueueTitle: "My Linked Investor & Asset Summary",
    maintQueueSub: "Isolated strictly to your Mobile No (PK) & account",
    adminAddTitle: "Add Authorized User",
    adminAddSub: "Create Email/Password login without leaving Admin session",
    adminToolsTitle: "All User Report & Cloud Tools",
    adminUsersTitle: "User Directory & Per-User Summary",
    adminReportTitle: "All User Activity Report (Live Audit Log)"
  },
  bn: {
    authHeading: "ক্লাউড অ্যাসেট পোর্টাল",
    authSub: "শুধুমাত্র অনুমোদিত ইনভেস্টর ও অ্যাডমিন লগইন",
    tabSignIn: "ইনভেস্টর লগইন",
    tabFirstAdmin: "প্রথমবার অ্যাডমিন সেটআপ",
    lblEmail: "ইমেইল ঠিকানা",
    lblPassword: "পাসওয়ার্ড",
    lblFullName: "অ্যাডমিনের নাম",
    lblChoosePass: "পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)",
    btnSignIn: "ক্লাউড ভল্টে লগইন করুন",
    btnActivateAdmin: "প্রাইমারি অ্যাডমিন চালু করুন",
    bootstrapHint: "প্রথমবার mrahaman27@gmail.com অ্যাকাউন্টের জন্য অ্যাডমিন পাসওয়ার্ড সেট করুন (কমপক্ষে ৬ অক্ষর)।",
    brandEyebrow: "ট্রেডিং এন্টারপ্রাইজ",
    brandSub: "ক্লাউড সম্পদ সফটওয়্যার",
    btnRegister: "নতুন সম্পদ",
    btnNewShort: "নতুন সম্পদ",
    grpWorkspace: "ওয়ার্কস্পেস",
    grpDivisions: "ট্রেডিং ডিভিশন",
    grpSystem: "সিস্টেম",
    navOverview: "প্রধান ড্যাশবোর্ড",
    navRegistry: "সম্পদ তালিকা",
    navMaint: "মেইনটেন্যান্স ও সার্ভিস",
    navValuation: "মূল্যায়ন ও অবচয়",
    navAdmin: "অ্যাডমিন প্যানেল",
    navReports: "রিপোর্টস",
    navInvestorEntry: "ইনভেস্টর এন্ট্রি",
    navLocalBusiness: "লোকাল বিজনেস",
    actTicket: "সার্ভিস টিকেট খুলুন",
    actCsv: "CSV রিপোর্ট ডাউনলোড",
    actBackup: "ক্লাউড ব্যাকআপ JSON",
    btnSignOut: "সাইন আউট",
    vaultSynced: "ক্লাউড লাইভ সিঙ্কড",
    heroBadge: "GOLD AND RUPA TRADING • লাইভ ক্লাউড সিঙ্ক",
    heroTitle: "GOLD, RUPA এবং OIL ASSET MANAGEMENT",
    heroDesc: "আপনার সম্পদকে কাজে লাগান — আপনার জন্য",
    heroBtnBrowse: "সব সম্পদ দেখুন",
    heroBtnVal: "অবচয় ক্যালকুলেটর",
    chartValTitle: "বিনিয়োগ, লাভ ও রিস্ক ফান্ড গ্রাফ",
    chartValSub: "অ্যাডমিনের প্রকাশিত মাসিক এক্সিকিউটিভ তথ্য অনুযায়ী",
    chartDonutTitle: "বিনিয়োগ, লাভ ও রিস্ক ফান্ড অনুপাত",
    chartDonutSub: "নির্বাচিত মাসের সামগ্রিক হিসাব",
    recentTitle: "মাসিক এক্সিকিউটিভ লেজার",
    recentSub: "সকল ইউজারের জন্য অ্যাডমিন কর্তৃক প্রকাশিত তথ্য",
    maintQueueTitle: "আমার ব্যক্তিগত বিনিয়োগ ও সম্পদ",
    maintQueueSub: "শুধুমাত্র আপনার মোবাইল নম্বর (PK) ও অ্যাকাউন্টের তথ্য",
    adminAddTitle: "নতুন ইউজার যোগ করুন",
    adminAddSub: "অ্যাডমিন সেশন থেকে নতুন ইমেইল/পাসওয়ার্ড অ্যাকাউন্ট তৈরি করুন",
    adminToolsTitle: "সব ইউজার রিপোর্ট ও ক্লাউড টুলস",
    adminUsersTitle: "ইউজার তালিকা ও সারসংক্ষেপ",
    adminReportTitle: "সকল ইউজারের অ্যাক্টিভিটি রিপোর্ট (লাইভ অডিট লগ)"
  }
};

const SAMPLE_ASSETS = [
  { id: "a1", tag: "GRT-AST-1001", name: "XRF Precious Metal Analyzer", category: "Warehouse & Weighing", status: "Active", cost: 24500, date: "2024-04-12", life: 8, location: "Assay Lab - Vault Wing", custodian: "Rupa Rahman", notes: "Gold & Silver purity spectrometer" },
  { id: "a2", tag: "GRT-AST-1002", name: "Biometric High-Security Vault Door", category: "Vault & Security Systems", status: "Active", cost: 38000, date: "2024-01-20", life: 15, location: "Main Bullion Vault", custodian: "Tariq Hasan", notes: "Dual-key + biometric vault access" },
  { id: "a3", tag: "GRT-AST-1003", name: "Multi-Screen Trading Desk Terminals (x8)", category: "Trading IT & Terminals", status: "Active", cost: 18600, date: "2025-02-05", life: 4, location: "Headquarters Trading Floor", custodian: "Nadia Karim", notes: "Live bullion ticker workstations" },
  { id: "a4", tag: "GRT-AST-1004", name: "Armored Dispatch Van #02", category: "Logistics & Fleet", status: "In Maintenance", cost: 46000, date: "2023-07-18", life: 7, location: "Secure Fleet Bay", custodian: "Kamal Uddin", notes: "GPS-tracked bullion transport" },
  { id: "a5", tag: "GRT-AST-1005", name: "Tempered Glass Display Counters (x10)", category: "Showroom & Fixtures", status: "Active", cost: 11200, date: "2024-09-10", life: 8, location: "Flagship Showroom", custodian: "Rupa Rahman", notes: "LED-lit reinforced showroom cases" },
  { id: "a6", tag: "GRT-AST-1006", name: "Precision Micro-Carat Balance Scale", category: "Warehouse & Weighing", status: "Reserved", cost: 5400, date: "2025-01-14", life: 6, location: "Branch Counter B", custodian: "Sadia Afrin", notes: "0.001g certified carat weighing" }
];

const SAMPLE_MAINT = [
  { id: "m1", assetId: "a4", type: "Hardware Repair", status: "In Progress", date: "2026-12-06", cost: 780, notes: "Armored door latch & suspension check" },
  { id: "m2", assetId: "a1", type: "Calibration & Assay Check", status: "Scheduled", date: "2026-12-14", cost: 450, notes: "Annual XRF purity calibration certificate" },
  { id: "m3", assetId: "a2", type: "Security Audit", status: "Completed", date: "2026-11-22", cost: 320, notes: "Biometric firmware & lock relay check" }
];

const VALID_RESTORE_VIEWS = ["dashboard", "inventory", "investor-entry", "valuation", "reports", "local-business"];
const VALID_REPORT_TYPES = ["investment", "pnl", "payment", "distribution", "deposit"];
const savedView = localStorage.getItem(VIEW_KEY);
const savedReportType = localStorage.getItem(REPORT_TYPE_KEY);

let state = { assets: [], maintenance: [], users: [], activityLogs: [], reportEntries: [], executiveOverview: [] };
let currentLang = localStorage.getItem(LANG_KEY) || "en";
let currentView = VALID_RESTORE_VIEWS.includes(savedView) ? savedView : "dashboard";
let currentReportType = VALID_REPORT_TYPES.includes(savedReportType) ? savedReportType : "investment";
let chartRange = "6m";
let inventoryMode = window.innerWidth < 680 ? "cards" : "table";

let currentAuthUser = null;
let currentProfile = null;
let adminPanelUnlocked = false;
let pendingAdminAction = null;
let bootstrapInProgress = false;
let userLoggedOutExplicitly = false;
let activeSyncKey = null;
let unsubSelfProfile = null;
let unsubscribers = [];

function readCachedProfile(uid) {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY) || "null");
    if (raw && raw.uid === uid && raw.status === "active" && raw.role) return raw;
  } catch {}
  return null;
}

function saveCachedProfile(profile) {
  try {
    if (profile && profile.uid) {
      localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify({
        uid: profile.uid,
        email: profile.email || "",
        displayName: profile.displayName || profile.email || "User",
        role: profile.role || "staff",
        status: profile.status || "active",
        mobileNo: profile.mobileNo || ""
      }));
    }
  } catch {}
}

function hideBootLoader() {
  window.__grtAuthResolved = true;
  const loader = document.getElementById("authBootLoader");
  if (loader) loader.hidden = true;
}

async function verifyAdminLockPassword(input) {
  const data = new TextEncoder().encode(ADMIN_LOCK_SALT + input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
  return hex === ADMIN_LOCK_HASH;
}

function fmtUsdPrecise(n) {
  return "$" + Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function isDecemberEntry(item) {
  const d = String(item?.date || "");
  const m = String(item?.month || "");
  if (/^\d{4}-12(-|$)/.test(d) || /^\d{4}-12$/.test(m)) return true;
  const ts = item?.createdAt;
  if (ts && typeof ts.toDate === "function") return ts.toDate().getMonth() === 11;
  if (ts && typeof ts.seconds === "number") return new Date(ts.seconds * 1000).getMonth() === 11;
  return false;
}

function getDecemberBdtStats() {
  const entries = [
    ...state.reportEntries.filter(r => isDecemberEntry(r)),
    ...state.assets
      .filter(a => isDecemberEntry(a) && !state.reportEntries.some(r => r.id === "rep_" + a.id))
      .map(a => ({
        id: a.id,
        mobileNo: a.mobileNo || a.custodian || "",
        investorName: a.name || "",
        sector: a.category || "",
        date: a.date || "",
        amountBdt: Number(a.amountBdt || 0),
        amountUsd: Number(a.cost || 0),
        reportType: "asset"
      }))
  ];
  const totalBdt = entries.reduce((s, r) => s + Number(r.amountBdt || 0), 0);
  const autoUsd = totalBdt / BDT_TO_USD_RATE;
  const recordedUsd = entries.reduce((s, r) => s + Number(r.amountUsd ?? r.amount ?? 0), 0);
  return { entries, totalBdt, autoUsd, recordedUsd };
}

function updateAdminLockUI() {
  const badge = document.getElementById("adminLockBadge");
  const countBadge = document.getElementById("navCountUsers");
  const invSheetBtn = document.getElementById("navAdminInvestorListBtn");
  const isAdmin = currentProfile?.role === "admin";
  if (invSheetBtn) {
    invSheetBtn.hidden = !isAdmin;
  }
  if (!badge || !countBadge) return;
  if (adminPanelUnlocked) {
    badge.hidden = true;
    countBadge.hidden = false;
  } else {
    badge.hidden = false;
    badge.textContent = "LOCKED";
    countBadge.hidden = true;
  }
}

function clearSubscriptions() {
  unsubscribers.forEach(fn => { try { fn(); } catch {} });
  unsubscribers = [];
}

function fmtMoney(n) {
  return "$" + Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 0 });
}

function fmtTime(val) {
  if (!val) return "—";
  const d = typeof val.toDate === "function" ? val.toDate() : new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[ch]);
}

function calcBookValue(asset, method = "straight", extraYears = 0) {
  const cost = Number(asset.cost) || 0;
  const salvage = cost * 0.1;
  const life = Math.max(1, Number(asset.life) || 5);
  const years = Math.max(0, (Date.now() - new Date(asset.date || Date.now()).getTime()) / (365.25 * 86400000) + extraYears);
  if (method === "declining") {
    const rate = 2 / life;
    return Math.max(salvage, cost * Math.pow(1 - rate, Math.min(years, life)));
  }
  const annual = (cost - salvage) / life;
  return Math.max(salvage, cost - annual * Math.min(years, life));
}

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.getElementById("toastContainer").appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function statusClass(s) {
  if (s === "Active") return "st-active";
  if (s === "In Maintenance") return "st-maint";
  if (s === "Reserved") return "st-reserved";
  return "st-retired";
}

function applyLanguage() {
  const dict = I18N[currentLang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById("langToggleLabel").textContent = currentLang === "en" ? "Language: EN / বাংলা" : "ভাষা: বাংলা / EN";
  const viewTitles = {
    dashboard: dict.navOverview,
    inventory: dict.navRegistry,
    maintenance: dict.navMaint,
    valuation: dict.navValuation,
    admin: dict.navAdmin,
    "local-business": dict.navLocalBusiness,
    reports: dict.navReports,
    "investor-entry": dict.navInvestorEntry
  };
  document.getElementById("pageHeading").textContent = viewTitles[currentView] || dict.navOverview;
}

function switchView(view) {
  if (view === "admin") {
    if (currentProfile?.role !== "admin") {
      toast("Admin access required");
      return;
    }
    if (!adminPanelUnlocked) {
      document.getElementById("adminLockError").hidden = true;
      document.getElementById("adminLockForm").reset();
      document.getElementById("adminLockModal").hidden = false;
      closeDrawer();
      setTimeout(() => document.getElementById("adminLockPassword").focus(), 50);
      return;
    }
  }
  currentView = view;
  if (VALID_RESTORE_VIEWS.includes(view)) {
    localStorage.setItem(VIEW_KEY, view);
  }
  document.querySelectorAll(".view-section").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  // EXECUTIVE OVERVIEW ADMIN FORM EVENT HANDLERS
document.getElementById("execMonthFilter")?.addEventListener("change", renderDashboard);

document.getElementById("btnToggleExecAdminForm")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const card = document.getElementById("execAdminFormCard");
  const open = card.hidden;
  card.hidden = !open;
  if (open && !document.getElementById("execMonthKey").value) {
    resetExecForm();
  }
  renderExecAdminHistory();
});

document.getElementById("btnExecNewMonth")?.addEventListener("click", () => resetExecForm());

document.getElementById("execMonthKey")?.addEventListener("change", e => {
  const mk = e.target.value;
  if (mk) document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
});

document.getElementById("execInvBdt")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdt = Number(document.getElementById("execInvBdt")?.value || 0);
  if (document.getElementById("execInvBdt").value !== "") {
    document.getElementById("execInvUsd").value = (bdt / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

document.getElementById("execRate")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdtEl = document.getElementById("execInvBdt");
  if (bdtEl && bdtEl.value !== "") {
    document.getElementById("execInvUsd").value = (Number(bdtEl.value || 0) / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

["execInvUsd", "execProfitBdt", "execRiskFundBdt"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateExecFormUsdHints);
});

document.getElementById("btnExecAutofill")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const mk = document.getElementById("execMonthKey").value || new Date().toISOString().slice(0, 7);
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const unified = getUnifiedAssets();
  const invBdt = unified.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const invUsd = unified.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  document.getElementById("execMonthKey").value = mk;
  if (!document.getElementById("execMonthName").value.trim()) {
    document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
  }
  document.getElementById("execInvBdt").value = invBdt.toFixed(2);
  document.getElementById("execInvUsd").value = (invUsd > 0 ? invUsd : invBdt / rate).toFixed(2);
  updateExecFormUsdHints();
  toast("Pulled Asset Registry investment totals into Executive Overview form");
});

document.getElementById("execOverviewForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can update Executive Overview");
    return;
  }
  const monthKey = document.getElementById("execMonthKey").value.trim().slice(0, 20);
  const docId = document.getElementById("execEditId").value || monthKey || ("exec_" + Date.now());
  const monthName = (document.getElementById("execMonthName").value.trim() || formatMonthNameFromKey(monthKey) || monthKey).slice(0, 60);
  const rateUsdToBdt = Math.max(0.01, Number(document.getElementById("execRate").value || BDT_TO_USD_RATE));
  const totalInvestmentBdt = Number(document.getElementById("execInvBdt").value || 0);
  const rawInvUsd = Number(document.getElementById("execInvUsd").value || 0);
  const totalInvestmentUsd = rawInvUsd > 0 ? rawInvUsd : Number((totalInvestmentBdt / rateUsdToBdt).toFixed(2));
  const actualProfitBdt = Number(document.getElementById("execProfitBdt").value || 0);
  const actualProfitUsd = Number((actualProfitBdt / rateUsdToBdt).toFixed(2));
  const totalRiskFundBdt = Number(document.getElementById("execRiskFundBdt").value || 0);
  const totalRiskFundUsd = Number((totalRiskFundBdt / rateUsdToBdt).toFixed(2));
  const notes = document.getElementById("execNotes").value.trim().slice(0, 500);

  const payload = {
    id: docId,
    monthKey,
    monthName,
    totalInvestmentBdt,
    totalInvestmentUsd,
    rateUsdToBdt,
    actualProfitBdt,
    actualProfitUsd,
    totalRiskFundBdt,
    totalRiskFundUsd,
    notes,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    const exists = state.executiveOverview.some(x => x.id === docId);
    if (exists) {
      await updateDoc(doc(db, "executiveOverview", docId), payload);
      await logActivity("EXEC_OVERVIEW_EDIT", "executiveOverview", docId, `Updated ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview updated for all users");
    } else {
      await setDoc(doc(db, "executiveOverview", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await logActivity("EXEC_OVERVIEW_ADD", "executiveOverview", docId, `Published ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview published to all users");
    }
    resetExecForm();
    selectExecMonth(docId);
  } catch (err) {
    toast("Executive save error: " + err.message);
  }
});

applyLanguage();
  closeDrawer();
  renderAll();
}

async function logActivity(action, entityType, entityId, details) {
  if (!currentAuthUser || !currentProfile) return;
  const id = "log_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
  await setDoc(doc(db, "activityLogs", id), {
    id,
    actorUid: currentAuthUser.uid,
    actorEmail: currentProfile.email,
    actorName: currentProfile.displayName,
    actorRole: currentProfile.role,
    action: String(action).slice(0, 120),
    entityType: String(entityType).slice(0, 80),
    entityId: String(entityId).slice(0, 128),
    details: String(details).slice(0, 1000),
    createdAt: serverTimestamp()
  });
}

async function seedStarterData() {
  const batch = writeBatch(db);
  for (const a of SAMPLE_ASSETS) {
    batch.set(doc(db, "assets", a.id), {
      ...a,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdByUid: currentAuthUser.uid,
      createdByName: currentProfile.displayName,
      updatedByUid: currentAuthUser.uid,
      updatedByName: currentProfile.displayName
    });
  }
  for (const m of SAMPLE_MAINT) {
    batch.set(doc(db, "maintenance", m.id), {
      ...m,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdByUid: currentAuthUser.uid,
      createdByName: currentProfile.displayName,
      updatedByUid: currentAuthUser.uid,
      updatedByName: currentProfile.displayName
    });
  }
  await batch.commit();
  await logActivity("SEED_SAMPLE", "assets", "batch", "Loaded starter GOLD AND RUPA TRADING portfolio");
  toast("Sample trading assets loaded to cloud");
}

function syncAdminVisibilityElements(isAdmin) {
  ["btnToggleExecAdminForm", "invOwnerWrap", "assetOwnerWrap", "repOwnerWrap"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.hidden = !isAdmin;
  });
  const formCard = document.getElementById("execAdminFormCard");
  if (formCard && !isAdmin) formCard.hidden = true;
}

function syncOwnerSelectOptions() {
  const opts = `<option value="">Auto-match by Mobile No (Primary Key)</option>` +
    state.users.map(u => `<option value="${esc(u.uid)}">${esc(u.displayName)} (${esc(u.email)})${u.mobileNo ? " — PK: " + esc(u.mobileNo) : ""}</option>`).join("");
  ["invOwnerUid", "assetOwnerUid", "repOwnerUid"].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = opts;
    if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
  });
}

function resolveOwnerUid(selectedUid, mobileNo) {
  if (currentProfile?.role !== "admin") return currentAuthUser.uid;
  if (selectedUid) return selectedUid;
  const norm = normalizeMobile(mobileNo);
  if (!norm) return "";
  const match = state.users.find(u => normalizeMobile(u.mobileNo) === norm);
  return match ? match.uid : "";
}

function subscribeScopedCollection(queryDefs, onMerged, onError) {
  const buckets = queryDefs.map(() => new Map());
  const emit = () => {
    const merged = new Map();
    buckets.forEach(b => b.forEach((docObj, id) => merged.set(id, docObj)));
    onMerged([...merged.values()]);
  };
  queryDefs.forEach((qRef, idx) => {
    unsubscribers.push(onSnapshot(qRef, snap => {
      buckets[idx].clear();
      snap.docs.forEach(d => buckets[idx].set(d.id, { ...d.data(), id: d.id }));
      emit();
    }, err => {
      if (onError) onError(err);
    }));
  });
}

function startCloudSync(user, profile) {
  clearSubscriptions();

  // Executive Overview: Admin-inputted official figures readable by ALL active users
  unsubscribers.push(onSnapshot(collection(db, "executiveOverview"), snap => {
    state.executiveOverview = snap.docs
      .map(d => ({ ...d.data(), id: d.id }))
      .sort((a, b) => String(a.monthKey || a.id || "").localeCompare(String(b.monthKey || b.id || "")));
    renderDashboard();
    if (profile.role === "admin") renderExecAdminHistory();
  }, err => toast("Executive overview sync warning: " + err.message)));

  if (profile.role === "admin") {
    const assetsRef = collection(db, "assets");
    unsubscribers.push(onSnapshot(assetsRef, snap => {
      state.assets = snap.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0));
      renderAll();
    }, err => toast("Sync warning: " + err.message)));

    const maintRef = collection(db, "maintenance");
    unsubscribers.push(onSnapshot(maintRef, snap => {
      state.maintenance = snap.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
      renderAll();
    }, err => toast("Maint sync error: " + err.message)));

    const reportsRef = collection(db, "reportEntries");
    unsubscribers.push(onSnapshot(reportsRef, snap => {
      state.reportEntries = snap.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      renderAll();
    }, () => {}));

    document.getElementById("navAdminBtn").hidden = false;
    const invBtn = document.getElementById("navAdminInvestorListBtn");
    if (invBtn) invBtn.hidden = false;
    updateAdminLockUI();
    unsubscribers.push(onSnapshot(collection(db, "users"), snap => {
      state.users = snap.docs.map(d => ({ ...d.data(), uid: d.id })).sort((a, b) => String(a.displayName || "").localeCompare(String(b.displayName || "")));
      syncOwnerSelectOptions();
      renderAdminPanel();
      document.getElementById("navCountUsers").textContent = state.users.length;
    }));
    unsubscribers.push(onSnapshot(collection(db, "activityLogs"), snap => {
      state.activityLogs = snap.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      renderAdminPanel();
    }, err => toast("Audit log sync error: " + err.message)));
  } else {
    // Non-Admin Users: strictly isolated to their own ownerUid / createdByUid / linked mobileNo
    const userMobile = String(profile.mobileNo || "").trim();
    const assetQueries = [
      query(collection(db, "assets"), where("ownerUid", "==", user.uid)),
      query(collection(db, "assets"), where("createdByUid", "==", user.uid))
    ];
    if (userMobile) {
      assetQueries.push(query(collection(db, "assets"), where("mobileNo", "==", userMobile)));
    }
    subscribeScopedCollection(assetQueries, rows => {
      state.assets = rows.sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0));
      renderAll();
    }, err => toast("Asset sync warning: " + err.message));

    const maintQueries = [
      query(collection(db, "maintenance"), where("ownerUid", "==", user.uid)),
      query(collection(db, "maintenance"), where("createdByUid", "==", user.uid))
    ];
    subscribeScopedCollection(maintQueries, rows => {
      state.maintenance = rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
      renderAll();
    }, err => toast("Maint sync warning: " + err.message));

    const reportQueries = [
      query(collection(db, "reportEntries"), where("ownerUid", "==", user.uid)),
      query(collection(db, "reportEntries"), where("createdByUid", "==", user.uid))
    ];
    if (userMobile) {
      reportQueries.push(query(collection(db, "reportEntries"), where("mobileNo", "==", userMobile)));
    }
    subscribeScopedCollection(reportQueries, rows => {
      state.reportEntries = rows.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      renderAll();
    }, err => toast("Report sync warning: " + err.message));

    document.getElementById("navAdminBtn").hidden = true;
    const invBtn = document.getElementById("navAdminInvestorListBtn");
    if (invBtn) invBtn.hidden = true;
    state.users = [];
    state.activityLogs = [];
    if (currentView === "admin") switchView("dashboard");
  }
  syncAdminVisibilityElements(profile.role === "admin");
}

function showGateError(elId, msg) {
  const el = document.getElementById(elId);
  el.textContent = msg;
  el.hidden = false;
}

function enterAppShell(user, profile) {
  hideBootLoader();
  currentAuthUser = user;
  currentProfile = profile;
  document.getElementById("authGate").hidden = true;
  document.getElementById("appShell").hidden = false;
  document.getElementById("sidebarUserName").textContent = profile.displayName || profile.email;
  const roleBadge = document.getElementById("sidebarUserRole");
  roleBadge.textContent = profile.role.toUpperCase();
  roleBadge.style.background = profile.role === "admin" ? "var(--gold-soft)" : "var(--sky-100)";
  roleBadge.style.color = profile.role === "admin" ? "#92400e" : "var(--sky-700)";
  document.querySelectorAll(".view-section").forEach(v => v.classList.toggle("active", v.id === "view-" + currentView));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === currentView));
  document.querySelectorAll(".nav-sub-btn").forEach(b => b.classList.toggle("active", b.dataset.report === currentReportType));
  document.querySelectorAll(".report-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.reportTab === currentReportType));
  // EXECUTIVE OVERVIEW ADMIN FORM EVENT HANDLERS
document.getElementById("execMonthFilter")?.addEventListener("change", renderDashboard);

document.getElementById("btnToggleExecAdminForm")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const card = document.getElementById("execAdminFormCard");
  const open = card.hidden;
  card.hidden = !open;
  if (open && !document.getElementById("execMonthKey").value) {
    resetExecForm();
  }
  renderExecAdminHistory();
});

document.getElementById("btnExecNewMonth")?.addEventListener("click", () => resetExecForm());

document.getElementById("execMonthKey")?.addEventListener("change", e => {
  const mk = e.target.value;
  if (mk) document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
});

document.getElementById("execInvBdt")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdt = Number(document.getElementById("execInvBdt")?.value || 0);
  if (document.getElementById("execInvBdt").value !== "") {
    document.getElementById("execInvUsd").value = (bdt / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

document.getElementById("execRate")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdtEl = document.getElementById("execInvBdt");
  if (bdtEl && bdtEl.value !== "") {
    document.getElementById("execInvUsd").value = (Number(bdtEl.value || 0) / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

["execInvUsd", "execProfitBdt", "execRiskFundBdt"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateExecFormUsdHints);
});

document.getElementById("btnExecAutofill")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const mk = document.getElementById("execMonthKey").value || new Date().toISOString().slice(0, 7);
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const unified = getUnifiedAssets();
  const invBdt = unified.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const invUsd = unified.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  document.getElementById("execMonthKey").value = mk;
  if (!document.getElementById("execMonthName").value.trim()) {
    document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
  }
  document.getElementById("execInvBdt").value = invBdt.toFixed(2);
  document.getElementById("execInvUsd").value = (invUsd > 0 ? invUsd : invBdt / rate).toFixed(2);
  updateExecFormUsdHints();
  toast("Pulled Asset Registry investment totals into Executive Overview form");
});

document.getElementById("execOverviewForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can update Executive Overview");
    return;
  }
  const monthKey = document.getElementById("execMonthKey").value.trim().slice(0, 20);
  const docId = document.getElementById("execEditId").value || monthKey || ("exec_" + Date.now());
  const monthName = (document.getElementById("execMonthName").value.trim() || formatMonthNameFromKey(monthKey) || monthKey).slice(0, 60);
  const rateUsdToBdt = Math.max(0.01, Number(document.getElementById("execRate").value || BDT_TO_USD_RATE));
  const totalInvestmentBdt = Number(document.getElementById("execInvBdt").value || 0);
  const rawInvUsd = Number(document.getElementById("execInvUsd").value || 0);
  const totalInvestmentUsd = rawInvUsd > 0 ? rawInvUsd : Number((totalInvestmentBdt / rateUsdToBdt).toFixed(2));
  const actualProfitBdt = Number(document.getElementById("execProfitBdt").value || 0);
  const actualProfitUsd = Number((actualProfitBdt / rateUsdToBdt).toFixed(2));
  const totalRiskFundBdt = Number(document.getElementById("execRiskFundBdt").value || 0);
  const totalRiskFundUsd = Number((totalRiskFundBdt / rateUsdToBdt).toFixed(2));
  const notes = document.getElementById("execNotes").value.trim().slice(0, 500);

  const payload = {
    id: docId,
    monthKey,
    monthName,
    totalInvestmentBdt,
    totalInvestmentUsd,
    rateUsdToBdt,
    actualProfitBdt,
    actualProfitUsd,
    totalRiskFundBdt,
    totalRiskFundUsd,
    notes,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    const exists = state.executiveOverview.some(x => x.id === docId);
    if (exists) {
      await updateDoc(doc(db, "executiveOverview", docId), payload);
      await logActivity("EXEC_OVERVIEW_EDIT", "executiveOverview", docId, `Updated ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview updated for all users");
    } else {
      await setDoc(doc(db, "executiveOverview", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await logActivity("EXEC_OVERVIEW_ADD", "executiveOverview", docId, `Published ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview published to all users");
    }
    resetExecForm();
    selectExecMonth(docId);
  } catch (err) {
    toast("Executive save error: " + err.message);
  }
});

applyLanguage();
  syncAdminVisibilityElements(profile.role === "admin");
  const nextSyncKey = user.uid + ":" + profile.role + ":" + (profile.mobileNo || "");
  if (activeSyncKey !== nextSyncKey) {
    activeSyncKey = nextSyncKey;
    startCloudSync(user, profile);
  }
}

function exitToAuthGate(errorMsg = "") {
  hideBootLoader();
  clearSubscriptions();
  if (unsubSelfProfile) {
    try { unsubSelfProfile(); } catch {}
    unsubSelfProfile = null;
  }
  activeSyncKey = null;
  currentAuthUser = null;
  currentProfile = null;
  adminPanelUnlocked = false;
  updateAdminLockUI();
  syncAdminVisibilityElements(false);
  state = { assets: [], maintenance: [], users: [], activityLogs: [], reportEntries: [], executiveOverview: [] };
  document.getElementById("appShell").hidden = true;
  document.getElementById("authGate").hidden = false;
  if (errorMsg) showGateError("loginError", errorMsg);
}

onAuthStateChanged(auth, async user => {
  hideBootLoader();
  if (!user) {
    if (!bootstrapInProgress) {
      localStorage.removeItem(PROFILE_CACHE_KEY);
      exitToAuthGate();
    }
    return;
  }
  if (bootstrapInProgress) return;

  // Instantly restore UI if cached active profile matches Firebase Auth user
  const cached = readCachedProfile(user.uid);
  if (cached && (!currentProfile || currentProfile.uid !== user.uid)) {
    enterAppShell(user, cached);
  }

  if (unsubSelfProfile) {
    try { unsubSelfProfile(); } catch {}
    unsubSelfProfile = null;
  }

  const userRef = doc(db, "users", user.uid);
  unsubSelfProfile = onSnapshot(userRef, async snap => {
    if (userLoggedOutExplicitly) return;
    if (!snap.exists()) {
      if (snap.metadata.fromCache) return;
      try {
        const serverSnap = await getDocFromServer(userRef);
        if (serverSnap.exists()) return;
      } catch {
        return;
      }
      localStorage.removeItem(PROFILE_CACHE_KEY);
      await signOut(auth).catch(() => {});
      exitToAuthGate("আপনার অ্যাকাউন্টটি অনুমোদিত নয় বা অ্যাডমিন দ্বারা মুছে ফেলা হয়েছে।");
      return;
    }
    const profile = snap.data();
    if (profile.status !== "active") {
      if (snap.metadata.fromCache) return;
      localStorage.removeItem(PROFILE_CACHE_KEY);
      await signOut(auth).catch(() => {});
      exitToAuthGate("আপনার অ্যাকাউন্টটি অ্যাডমিন দ্বারা নিষ্ক্রিয় (Disabled) করা হয়েছে।");
      return;
    }
    saveCachedProfile(profile);
    enterAppShell(user, profile);
    if (sessionStorage.getItem(LOGIN_SESSION_KEY) !== user.uid) {
      sessionStorage.setItem(LOGIN_SESSION_KEY, user.uid);
      try {
        await updateDoc(userRef, { lastLoginAt: serverTimestamp() });
        await logActivity("LOGIN", "auth", user.uid, `Signed in (${profile.email})`);
      } catch {}
    }
  }, err => {
    // Never auto-logout on transient network/stream errors during refresh
    if (!currentProfile && !readCachedProfile(user.uid)) {
      toast("Syncing cloud session: " + err.message);
    }
  });
});

// LOGIN & FIRST-TIME ADMIN BOOTSTRAP HANDLERS
document.getElementById("tabLoginMode").addEventListener("click", () => {
  document.getElementById("tabLoginMode").classList.add("active");
  document.getElementById("tabBootstrapMode").classList.remove("active");
  document.getElementById("loginForm").hidden = false;
  document.getElementById("bootstrapForm").hidden = true;
});

document.getElementById("tabBootstrapMode").addEventListener("click", () => {
  document.getElementById("tabBootstrapMode").classList.add("active");
  document.getElementById("tabLoginMode").classList.remove("active");
  document.getElementById("bootstrapForm").hidden = false;
  document.getElementById("loginForm").hidden = true;
});

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  document.getElementById("loginError").hidden = true;
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  const btn = document.getElementById("btnLoginSubmit");
  btn.disabled = true;
  try {
    await setPersistence(auth, browserLocalPersistence).catch(() =>
      setPersistence(auth, indexedDBLocalPersistence).catch(() => {})
    );
    await signInWithEmailAndPassword(auth, email, pass);
  } catch (err) {
    showGateError("loginError", "লগইন ব্যর্থ হয়েছে: ইমেইল বা পাসওয়ার্ড সঠিক নয়। (" + err.code + ")");
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("bootstrapForm").addEventListener("submit", async e => {
  e.preventDefault();
  document.getElementById("bootError").hidden = true;
  const name = document.getElementById("bootName").value.trim() || "Primary Admin";
  const email = document.getElementById("bootEmail").value.trim().toLowerCase();
  const pass = document.getElementById("bootPassword").value;
  if (email !== PRIMARY_ADMIN_EMAIL) {
    showGateError("bootError", "Only " + PRIMARY_ADMIN_EMAIL + " can run primary admin bootstrap.");
    return;
  }
  const btn = document.getElementById("btnBootSubmit");
  btn.disabled = true;
  bootstrapInProgress = true;
  try {
    let cred;
    try {
      cred = await createUserWithEmailAndPassword(auth, email, pass);
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        cred = await signInWithEmailAndPassword(auth, email, pass);
      } else {
        throw err;
      }
    }
    const uid = cred.user.uid;
    const initSnap = await getDoc(doc(db, "config", "initialized"));
    if (!initSnap.exists()) {
      const batch = writeBatch(db);
      batch.set(doc(db, "users", uid), {
        uid,
        email: PRIMARY_ADMIN_EMAIL,
        displayName: name.slice(0, 120),
        role: "admin",
        status: "active",
        assetsCreated: 0,
        assetsUpdated: 0,
        ticketsLogged: 0,
        lastLoginAt: serverTimestamp(),
        createdAt: serverTimestamp(),
        createdBy: uid
      });
      batch.set(doc(db, "config", "initialized"), {
        adminEmail: PRIMARY_ADMIN_EMAIL,
        adminUid: uid,
        initializedAt: serverTimestamp()
      });
      await batch.commit();
      currentAuthUser = cred.user;
      currentProfile = { uid, email: PRIMARY_ADMIN_EMAIL, displayName: name, role: "admin", status: "active" };
      await seedStarterData();
    }
    bootstrapInProgress = false;
    const userSnap = await getDoc(doc(db, "users", uid));
    if (userSnap.exists() && userSnap.data().status === "active") {
      enterAppShell(cred.user, userSnap.data());
      toast("Primary Admin activated!");
    }
  } catch (err) {
    bootstrapInProgress = false;
    await signOut(auth).catch(() => {});
    showGateError("bootError", "Setup error: " + err.message);
  } finally {
    btn.disabled = false;
  }
});

function getRowEffectiveUsd(item) {
  const rawUsd = Number(item?.cost ?? item?.amountUsd ?? item?.amount ?? 0);
  const bdt = Number(item?.amountBdt || 0);
  if (rawUsd > 0) return rawUsd;
  if (bdt > 0) return Number((bdt / BDT_TO_USD_RATE).toFixed(2));
  return 0;
}

function getUnifiedAssets() {
  const fromAssets = state.assets.map(a => ({
    ...a,
    cost: getRowEffectiveUsd(a),
    amountBdt: Number(a.amountBdt || 0),
    _source: "assets"
  }));
  const extraInvestors = state.reportEntries
    .filter(r => r.reportType === "investment" && !state.assets.some(a => a.id === r.id || "rep_" + a.id === r.id))
    .map(r => ({
      id: r.id,
      tag: r.reference || ("INV-" + String(r.id).slice(-4).toUpperCase()),
      name: r.investorName || "Investor",
      category: r.sector || "Gold Trading",
      status: r.status || "Active",
      cost: getRowEffectiveUsd(r),
      amountBdt: Number(r.amountBdt || 0),
      mobileNo: r.mobileNo || "",
      email: r.email || "",
      date: r.date || "",
      life: 5,
      location: r.sector || "Investment",
      custodian: r.mobileNo || "",
      notes: r.reference || "",
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      _source: "reportEntries"
    }));
  return [...fromAssets, ...extraInvestors];
}

// RENDERING FUNCTIONS
function renderAll() {
  const unified = getUnifiedAssets();
  document.getElementById("navCountAssets").textContent = unified.length;
  const maintBadge = document.getElementById("navCountMaint");
  if (maintBadge) maintBadge.textContent = state.maintenance.filter(m => m.status !== "Completed").length;
  renderDashboard();
  renderInventory();
  renderMaintenance();
  renderValuation();
  renderReports();
  renderInvestorEntries();
  if (currentProfile?.role === "admin") renderAdminPanel();
}

function formatMonthNameFromKey(key) {
  if (!/^\d{4}-\d{2}$/.test(String(key || ""))) return "";
  const [yr, mo] = key.split("-").map(Number);
  const dt = new Date(yr, mo - 1, 1);
  return dt.toLocaleString("en-US", { month: "long", year: "numeric" });
}

function updateExecFormUsdHints() {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const invUsd = Number(document.getElementById("execInvUsd")?.value || 0);
  const profBdt = Number(document.getElementById("execProfitBdt")?.value || 0);
  const riskBdt = Number(document.getElementById("execRiskFundBdt")?.value || 0);
  const invHint = document.getElementById("execInvUsdHint");
  const profHint = document.getElementById("execProfitUsdHint");
  const riskHint = document.getElementById("execRiskUsdHint");
  if (invHint) invHint.textContent = invUsd ? `(@ ${rate} BDT/USD)` : "";
  if (profHint) profHint.textContent = document.getElementById("execProfitBdt")?.value !== "" ? `(= ${fmtUsdPrecise(profBdt / rate)})` : "";
  if (riskHint) riskHint.textContent = document.getElementById("execRiskFundBdt")?.value !== "" ? `(= ${fmtUsdPrecise(riskBdt / rate)})` : "";
}

function resetExecForm(presetMonthKey = "") {
  const form = document.getElementById("execOverviewForm");
  if (!form) return;
  form.reset();
  const mk = presetMonthKey || new Date().toISOString().slice(0, 7);
  document.getElementById("execEditId").value = "";
  document.getElementById("execMonthKey").value = mk;
  document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
  document.getElementById("execRate").value = String(BDT_TO_USD_RATE);
  document.getElementById("btnExecSave").textContent = "Save Executive Overview";
  updateExecFormUsdHints();
}

window.editExecOverview = id => {
  const r = state.executiveOverview.find(x => x.id === id);
  if (!r) return;
  document.getElementById("execAdminFormCard").hidden = false;
  document.getElementById("execEditId").value = r.id;
  document.getElementById("execMonthKey").value = r.monthKey || r.id;
  document.getElementById("execMonthName").value = r.monthName || formatMonthNameFromKey(r.monthKey);
  document.getElementById("execRate").value = r.rateUsdToBdt ?? BDT_TO_USD_RATE;
  document.getElementById("execInvBdt").value = r.totalInvestmentBdt ?? 0;
  document.getElementById("execInvUsd").value = r.totalInvestmentUsd ?? 0;
  document.getElementById("execProfitBdt").value = r.actualProfitBdt ?? 0;
  document.getElementById("execRiskFundBdt").value = r.totalRiskFundBdt ?? 0;
  document.getElementById("execNotes").value = r.notes || "";
  document.getElementById("btnExecSave").textContent = "Update " + (r.monthName || r.monthKey);
  updateExecFormUsdHints();
  document.getElementById("execAdminFormCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.deleteExecOverview = async id => {
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can delete Executive Overview records");
    return;
  }
  const r = state.executiveOverview.find(x => x.id === id);
  try {
    await deleteDoc(doc(db, "executiveOverview", id));
    await logActivity("EXEC_OVERVIEW_DELETE", "executiveOverview", id, `Deleted Executive Overview ${r?.monthName || id}`);
    toast("Executive month removed");
  } catch (err) {
    toast("Delete error: " + err.message);
  }
};

window.selectExecMonth = id => {
  const sel = document.getElementById("execMonthFilter");
  if (sel && [...sel.options].some(o => o.value === id)) {
    sel.value = id;
    renderDashboard();
  }
};

function renderExecAdminHistory() {
  const wrap = document.getElementById("execAdminHistoryWrap");
  if (!wrap || currentProfile?.role !== "admin") return;
  const rows = state.executiveOverview.slice().reverse();
  if (!rows.length) {
    wrap.innerHTML = `<p style="margin:0;color:#64748b;font-size:13px;">No monthly Executive Overview records saved yet. Enter your first month above.</p>`;
    return;
  }
  wrap.innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Month</th><th>Rate</th><th>Total Inv (BDT)</th><th>Total Inv (USD)</th><th>Actual Profit (BDT)</th><th>Risk Fund Saved</th><th>Actions</th></tr></thead>
    <tbody>${rows.map(r => `<tr>
      <td><strong>${esc(r.monthName)}</strong><div style="font-size:11px;color:#64748b;">${esc(r.monthKey)}</div></td>
      <td>&#2547;${Number(r.rateUsdToBdt || BDT_TO_USD_RATE)}</td>
      <td><strong>${fmtBdt(r.totalInvestmentBdt)}</strong></td>
      <td><strong style="color:#0284c7;">${fmtUsdPrecise(r.totalInvestmentUsd)}</strong></td>
      <td><strong style="color:${Number(r.actualProfitBdt) >= 0 ? "#059669" : "#dc2626"};">${fmtBdt(r.actualProfitBdt)}</strong></td>
      <td><strong style="color:#d97706;">${fmtBdt(r.totalRiskFundBdt)}</strong></td>
      <td><div class="action-row">
        <button class="mini-btn" type="button" onclick="editExecOverview('${esc(r.id)}')">Edit</button>
        <button class="mini-btn" type="button" style="color:#b91c1c;" onclick="deleteExecOverview('${esc(r.id)}')">Del</button>
      </div></td>
    </tr>`).join("")}</tbody></table></div>`;
}

function renderDashboard() {
  const execList = state.executiveOverview.slice(); // sorted ascending by monthKey
  const monthSel = document.getElementById("execMonthFilter");
  if (monthSel) {
    const prevSel = monthSel.value || "latest";
    monthSel.innerHTML = `<option value="latest">Latest Month (${execList.length})</option>` +
      execList.slice().reverse().map(r => `<option value="${esc(r.id)}">${esc(r.monthName || r.monthKey)}</option>`).join("");
    monthSel.value = prevSel === "latest" || execList.some(r => r.id === prevSel) ? prevSel : "latest";
  }

  const pickedId = monthSel?.value || "latest";
  const activeRec = execList.length
    ? (pickedId === "latest" ? execList[execList.length - 1] : (execList.find(x => x.id === pickedId) || execList[execList.length - 1]))
    : null;

  const headingEl = document.getElementById("execSelectedMonthHeading");
  const metaEl = document.getElementById("execSelectedMeta");
  if (headingEl) {
    headingEl.textContent = activeRec ? `${activeRec.monthName} — Executive Overview` : "Executive Overview (Awaiting Admin Input)";
  }
  if (metaEl) {
    metaEl.textContent = activeRec
      ? `Rate: 1 USD = ৳${Number(activeRec.rateUsdToBdt || BDT_TO_USD_RATE)}${activeRec.notes ? " • " + activeRec.notes : ""}`
      : (currentProfile?.role === "admin"
        ? "Click '+ Edit Executive Overview' to publish monthly investment, rate, actual profit & risk fund data."
        : "Admin has not published monthly Executive Overview figures yet.");
  }

  const rate = Math.max(0.01, Number(activeRec?.rateUsdToBdt || BDT_TO_USD_RATE));
  const invBdt = Number(activeRec?.totalInvestmentBdt || 0);
  const invUsd = Number(activeRec?.totalInvestmentUsd || 0);
  const profitBdt = Number(activeRec?.actualProfitBdt || 0);
  const profitUsd = profitBdt / rate;
  const riskBdt = Number(activeRec?.totalRiskFundBdt || 0);
  const riskUsd = riskBdt / rate;
  const roiPct = invBdt > 0 ? ((profitBdt / invBdt) * 100).toFixed(2) : "0.00";
  const riskPct = invBdt > 0 ? ((riskBdt / invBdt) * 100).toFixed(2) : "0.00";
  const cumProfitBdt = execList.reduce((s, r) => s + Number(r.actualProfitBdt || 0), 0);
  const cumRiskBdt = execList.reduce((s, r) => s + Number(r.totalRiskFundBdt || 0), 0);

  document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Name of Month</span><span class="pill-tag">Month</span></div>
      <div class="kpi-value" style="font-size:1.35rem;">${esc(activeRec?.monthName || "Not Set")}</div>
      <div class="kpi-foot">${execList.length} published month(s)</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Total Investment BDT</span><span class="pill-tag">BDT</span></div>
      <div class="kpi-value" style="color:#92400e;">${fmtBdt(invBdt)}</div>
      <div class="kpi-foot">Rate: 1 USD = &#2547;${rate}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Total Investment USD</span><span class="pill-tag">USD</span></div>
      <div class="kpi-value" style="color:#0284c7;">${fmtUsdPrecise(invUsd)}</div>
      <div class="kpi-foot">Converted @ &#2547;${rate} BDT/USD</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">+ Actual Profit (BDT)</span><span class="pill-tag">${Number(roiPct) >= 0 ? "Profit" : "Loss"}</span></div>
      <div class="kpi-value" style="color:${profitBdt >= 0 ? "#059669" : "#dc2626"};">${fmtBdt(profitBdt)}</div>
      <div class="kpi-foot">${fmtUsdPrecise(profitUsd)} &bull; ROI: ${roiPct}%</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">+ Total Risk Fund Saved</span><span class="pill-tag">Reserve</span></div>
      <div class="kpi-value" style="color:#d97706;">${fmtBdt(riskBdt)}</div>
      <div class="kpi-foot">${fmtUsdPrecise(riskUsd)} &bull; ${riskPct}% reserve</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Rate USD to BDT</span><span class="pill-tag">FX</span></div>
      <div class="kpi-value" style="color:#0369a1;">&#2547;${rate}</div>
      <div class="kpi-foot">All-time Risk Fund: ${fmtBdt(cumRiskBdt)} | Profit: ${fmtBdt(cumProfitBdt)}</div>
    </div>
  `;

  // CHART 1: Monthly Executive Trajectory formatted strictly from Admin Executive Overview data
  const sliceCount = chartRange === "6m" ? 6 : (chartRange === "1y" ? 12 : execList.length);
  const series = execList.slice(-Math.max(1, sliceCount));
  const valWrap = document.getElementById("valuationChartWrap");
  if (!series.length) {
    valWrap.innerHTML = `<p style="text-align:center;padding:36px 16px;color:#64748b;">No Executive Overview monthly entries yet. Charts will auto-format as soon as Admin saves a month.</p>`;
  } else {
    const maxScale = Math.max(
      1,
      ...series.map(m => Math.max(Number(m.totalInvestmentBdt || 0), Math.abs(Number(m.actualProfitBdt || 0)), Number(m.totalRiskFundBdt || 0)))
    );
    const leftPad = 36, rightPad = 24, chartW = 480, plotW = chartW - leftPad - rightPad;
    const stepX = series.length > 1 ? plotW / (series.length - 1) : 0;
    const barW = Math.min(34, Math.max(14, Math.floor(plotW / Math.max(2, series.length * 1.8))));
    const baseY = 152, topY = 26, usableH = baseY - topY;
    const pts = series.map((m, i) => {
      const x = series.length === 1 ? chartW / 2 : (leftPad + i * stepX);
      const mInv = Number(m.totalInvestmentBdt || 0);
      const mProf = Number(m.actualProfitBdt || 0);
      const mRisk = Number(m.totalRiskFundBdt || 0);
      const yInv = baseY - (mInv / maxScale) * usableH;
      const yProf = baseY - (Math.max(0, mProf) / maxScale) * usableH;
      const yRisk = baseY - (mRisk / maxScale) * usableH;
      return {
        x,
        yInv,
        barH: Math.max(2, baseY - yInv),
        yProf,
        yRisk,
        label: (m.monthName || m.monthKey || "").slice(0, 8),
        tip: `${m.monthName} (Rate ৳${m.rateUsdToBdt}) — Inv: ${fmtBdt(mInv)} (${fmtUsdPrecise(m.totalInvestmentUsd)}) | Profit: ${fmtBdt(mProf)} | Risk Fund: ${fmtBdt(mRisk)}`
      };
    });
    const profLine = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.yProf.toFixed(1)}`).join(" ");
    const riskLine = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.yRisk.toFixed(1)}`).join(" ");

    valWrap.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;font-weight:700;margin-bottom:6px;color:#475569;">
        <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:3px;background:#38bdf8;display:inline-block;"></span>Investment (BDT)</span>
        <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:50%;background:#059669;display:inline-block;"></span>Actual Profit (BDT)</span>
        <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:2px;background:#f59e0b;display:inline-block;"></span>Risk Fund Saved (BDT)</span>
      </div>
      <svg viewBox="0 0 ${chartW} 195" width="100%" height="195" aria-label="Executive Overview Trajectory Chart">
        <path d="M22 ${baseY}H458M22 ${(baseY + topY) / 2}H458M22 ${topY}H458" stroke="#e2e8f0" stroke-dasharray="4 4"/>
        ${pts.map(p => `<rect x="${(p.x - barW / 2).toFixed(1)}" y="${p.yInv.toFixed(1)}" width="${barW}" height="${p.barH.toFixed(1)}" rx="5" fill="#7dd3fc" fill-opacity="0.72" />`).join("")}
        ${pts.length > 1 ? `<path d="${profLine}" fill="none" stroke="#059669" stroke-width="2.8" stroke-linecap="round"/>` : ""}
        ${pts.length > 1 ? `<path d="${riskLine}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>` : ""}
        ${pts.map(p => `
          <g class="chart-pt" data-tip="${esc(p.tip)}" style="cursor:pointer;">
            <circle cx="${p.x.toFixed(1)}" cy="${p.yProf.toFixed(1)}" r="5" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>
            <circle cx="${p.x.toFixed(1)}" cy="${p.yRisk.toFixed(1)}" r="4.5" fill="#ffffff" stroke="#f59e0b" stroke-width="2.4"/>
            <text x="${p.x.toFixed(1)}" y="176" text-anchor="middle" font-size="10.5" fill="#475569" font-weight="700">${esc(p.label)}</text>
          </g>`).join("")}
      </svg>
      <div id="valTooltip" class="chart-tooltip"></div>
    `;

    document.querySelectorAll("#valuationChartWrap .chart-pt").forEach(pt => {
      pt.addEventListener("mouseenter", () => {
        const tip = document.getElementById("valTooltip");
        tip.textContent = pt.dataset.tip;
        tip.style.opacity = "1";
        tip.style.left = "14px";
        tip.style.top = "28px";
      });
      pt.addEventListener("mouseleave", () => {
        const tip = document.getElementById("valTooltip");
        if (tip) tip.style.opacity = "0";
      });
    });
  }

  // CHART 2: Executive Breakdown Donut (Investment BDT vs Actual Profit BDT vs Risk Fund Saved BDT)
  const slices = activeRec ? [
    { label: "Total Investment (BDT)", bdt: invBdt, usd: invUsd, color: "#0284c7" },
    { label: profitBdt >= 0 ? "+ Actual Profit (BDT)" : "Actual Loss (BDT)", bdt: Math.abs(profitBdt), usd: Math.abs(profitUsd), color: profitBdt >= 0 ? "#059669" : "#dc2626" },
    { label: "+ Risk Fund Saved (BDT)", bdt: riskBdt, usd: riskUsd, color: "#f59e0b" }
  ].filter(s => s.bdt > 0) : [];
  const sliceSum = slices.reduce((s, x) => s + x.bdt, 0) || 1;
  let offset = 0;
  const r = 54, c = 2 * Math.PI * r;
  const rings = slices.map(item => {
    const dash = (item.bdt / sliceSum) * c;
    const el = `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${item.color}" stroke-width="20" stroke-dasharray="${dash} ${c}" stroke-dashoffset="${-offset}" transform="rotate(-90 75 75)"/>`;
    offset += dash;
    return el;
  }).join("");

  document.getElementById("categoryDonutWrap").innerHTML = `
    <svg viewBox="0 0 150 150" width="155" height="155" aria-label="Executive Capital, Profit & Risk Fund Donut">
      <circle cx="75" cy="75" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="20"/>
      ${rings}
      <text x="75" y="71" text-anchor="middle" font-size="14" font-weight="800" fill="${Number(roiPct) >= 0 ? "#059669" : "#dc2626"}">${roiPct}%</text>
      <text x="75" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">PROFIT ROI</text>
    </svg>
    <div class="legend-list">
      ${slices.map(item => `
        <div class="legend-row">
          <span style="display:flex;align-items:center;gap:8px;"><span class="legend-swatch" style="background:${item.color}"></span>${esc(item.label)}</span>
          <strong style="text-align:right;">${fmtBdt(item.bdt)} <small style="color:#64748b;">(${Math.round((item.bdt / sliceSum) * 100)}%)</small></strong>
        </div>`).join("") || "<span style='color:#64748b'>Awaiting Admin Executive Overview entry.</span>"}
    </div>
  `;

  // Split Card 1: Monthly Executive Ledger (Visible to ALL Users)
  document.getElementById("recentAssetsList").innerHTML = execList.slice().reverse().slice(0, 6).map(m => `
    <div class="compact-item" style="cursor:pointer;" onclick="selectExecMonth('${esc(m.id)}')">
      <div>
        <strong>${esc(m.monthName || m.monthKey)}</strong>
        <div style="font-size:12px;color:#64748b;">Inv: ${fmtBdt(m.totalInvestmentBdt)} (${fmtUsdPrecise(m.totalInvestmentUsd)}) &bull; Rate: &#2547;${Number(m.rateUsdToBdt || BDT_TO_USD_RATE)}</div>
      </div>
      <div style="text-align:right;">
        <strong style="color:${Number(m.actualProfitBdt) >= 0 ? "#059669" : "#dc2626"};">${fmtBdt(m.actualProfitBdt)}</strong>
        <div style="font-size:11.5px;color:#d97706;font-weight:700;">Risk: ${fmtBdt(m.totalRiskFundBdt)}</div>
      </div>
    </div>`).join("") || "<p>No monthly Executive Overview published yet.</p>";

  // Split Card 2: Strictly Scoped Personal Summary (or Admin total portfolio summary)
  const myUnified = getUnifiedAssets();
  const myBdt = myUnified.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const myUsd = myUnified.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  const mySumType = t => state.reportEntries.filter(x => x.reportType === t).reduce((s, x) => s + Number(x.amount || 0), 0);
  const scopeLabel = currentProfile?.role === "admin"
    ? "All Portfolio Records (Admin View)"
    : ("Mobile PK: " + (currentProfile?.mobileNo || "Account UID"));

  document.getElementById("priorityMaintList").innerHTML = `
    <div class="compact-item">
      <div><strong>${esc(currentProfile?.displayName || "My Account")}</strong><div style="font-size:12px;color:#0369a1;font-weight:700;">${esc(scopeLabel)}</div></div>
      <span class="pill-tag">${myUnified.length} Entries</span>
    </div>
    <div class="compact-item">
      <div><strong>My Invested Capital</strong><div style="font-size:12px;color:#64748b;">BDT &amp; USD synced to your account</div></div>
      <div style="text-align:right;"><strong>${fmtBdt(myBdt)}</strong><div style="font-size:12px;color:#0284c7;font-weight:700;">${fmtUsdPrecise(myUsd)}</div></div>
    </div>
    <div class="compact-item">
      <div><strong>My Payments &amp; Profit Distributed</strong><div style="font-size:12px;color:#64748b;">Deposits: ${fmtUsdPrecise(mySumType("deposit"))}</div></div>
      <div style="text-align:right;"><strong style="color:#059669;">Dist: ${fmtUsdPrecise(mySumType("distribution"))}</strong><div style="font-size:12px;color:#64748b;">Pay: ${fmtUsdPrecise(mySumType("payment"))}</div></div>
    </div>
  `;
}

function syncInventoryCategoryFilter(unifiedList) {
  const sel = document.getElementById("filterCategory");
  if (!sel) return;
  const prev = sel.value || "all";
  const cats = [...new Set([
    "Gold Trading",
    "Rupa Trading",
    "Oil Trading",
    "Software Development and Selling",
    "Online Business & Commodity Trading",
    "Academic Courses Development and Selling",
    "Land Selling and Flat Share Selling",
    "Agri",
    ...unifiedList.map(a => a.category).filter(Boolean)
  ])];
  sel.innerHTML = `<option value="all">All Categories</option>` + cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  sel.value = prev === "all" || cats.includes(prev) ? prev : "all";
}

function getFilteredAssets() {
  const unified = getUnifiedAssets();
  syncInventoryCategoryFilter(unified);
  const q = document.getElementById("globalSearch").value.trim().toLowerCase();
  const cat = document.getElementById("filterCategory").value;
  const st = document.getElementById("filterStatus").value;
  const sort = document.getElementById("sortAssets").value;

  const list = unified.filter(a =>
    (cat === "all" || a.category === cat) &&
    (st === "all" || a.status === st) &&
    (!q || [a.name, a.tag, a.custodian, a.location, a.category, a.mobileNo, a.email].some(v => (v || "").toLowerCase().includes(q)))
  );

  if (sort === "value-desc") list.sort((a, b) => getRowEffectiveUsd(b) - getRowEffectiveUsd(a));
  else if (sort === "value-asc") list.sort((a, b) => getRowEffectiveUsd(a) - getRowEffectiveUsd(b));
  else if (sort === "name-asc") list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
  return list;
}

function renderInventory() {
  document.getElementById("btnModeTable").classList.toggle("active", inventoryMode === "table");
  document.getElementById("btnModeCards").classList.toggle("active", inventoryMode === "cards");

  const allUnified = getUnifiedAssets();
  const list = getFilteredAssets();

  // Auto-calculate Investor Amounts from Asset Registry Data
  const totalBdt = list.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const totalUsd = list.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  const autoUsdAt137 = totalBdt / BDT_TO_USD_RATE;
  const uniquePks = new Set(list.map(a => normalizeMobile(a.mobileNo || a.custodian)).filter(Boolean)).size;

  const pkTotals = new Map();
  allUnified.forEach(a => {
    const pk = normalizeMobile(a.mobileNo || a.custodian);
    if (!pk) return;
    const prev = pkTotals.get(pk) || { bdt: 0, usd: 0, count: 0 };
    prev.bdt += Number(a.amountBdt || 0);
    prev.usd += getRowEffectiveUsd(a);
    prev.count += 1;
    pkTotals.set(pk, prev);
  });

  const kpiWrap = document.getElementById("inventoryKpiGrid");
  if (kpiWrap) {
    kpiWrap.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Asset Registry Entries</span><span class="pill-tag">Count</span></div>
        <div class="kpi-value">${list.length}</div>
        <div class="kpi-foot">of ${allUnified.length} total cloud entries</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Unique Investors (PK)</span><span class="pill-tag">Mobile</span></div>
        <div class="kpi-value" style="color:#0369a1;">${uniquePks}</div>
        <div class="kpi-foot">Linked via Mobile No (Primary Key)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Total Investor BDT</span><span class="pill-tag">BDT</span></div>
        <div class="kpi-value" style="color:#92400e;">${fmtBdt(totalBdt)}</div>
        <div class="kpi-foot">@ ${BDT_TO_USD_RATE} BDT = ${fmtUsdPrecise(autoUsdAt137)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Calculated Investor USD</span><span class="pill-tag">Auto</span></div>
        <div class="kpi-value" style="color:#059669;">${fmtUsdPrecise(totalUsd)}</div>
        <div class="kpi-foot">Auto-summed from Asset Registry</div>
      </div>
    `;
  }

  const wrap = document.getElementById("inventoryContainer");
  if (!list.length) {
    wrap.innerHTML = `<p style="text-align:center;padding:24px;color:#64748b;">No assets match your current filters.</p>`;
    return;
  }

  if (inventoryMode === "cards") {
    const isAdminUser = currentProfile?.role === "admin";
    wrap.innerHTML = `<div class="cards-grid">${list.map(a => {
      const rowUsd = getRowEffectiveUsd(a);
      const pk = normalizeMobile(a.mobileNo || a.custodian);
      const pkSum = pk ? pkTotals.get(pk) : null;
      return `
      <div class="asset-tile">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <small style="font-weight:800;color:#0284c7;">${esc(a.tag)}</small>
          <span class="status-chip ${statusClass(a.status)}">${esc(a.status)}</span>
        </div>
        <strong>${esc(a.name)}</strong>
        <div style="font-size:12.5px;color:#64748b;">${esc(a.category)} &bull; Mobile PK: ${esc(a.mobileNo || a.custodian || "—")}<br/>BDT: ${fmtBdt(a.amountBdt || 0)}${pkSum && pkSum.count > 1 ? ` &bull; Investor Total: ${fmtUsdPrecise(pkSum.usd)}` : ""}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
          <strong>${fmtUsdPrecise(rowUsd)}</strong>
          <div class="action-row">
            <button class="mini-btn" onclick="openDetail('${esc(a.id)}')">Tag</button>
            <button class="mini-btn" onclick="openEdit('${esc(a.id)}')">Edit</button>
            ${isAdminUser ? `<button class="mini-btn" style="color:#b91c1c;" onclick="deleteAsset('${esc(a.id)}')">Del</button>` : ""}
          </div>
        </div>
      </div>`;
    }).join("")}</div>`;
  } else {
    const isAdminUser = currentProfile?.role === "admin";
    wrap.innerHTML = `<div class="table-scroll"><table>
      <thead><tr><th>Tag</th><th>Name</th><th>Category</th><th>Mobile No (PK)</th><th>Email</th><th>BDT (&#2547;)</th><th>USD ($)</th><th>Investor Total (PK)</th><th>Actions</th></tr></thead>
      <tbody>${list.map(a => {
        const bdtVal = Number(a.amountBdt || 0);
        const rowUsd = getRowEffectiveUsd(a);
        const pk = normalizeMobile(a.mobileNo || a.custodian);
        const pkSum = pk ? pkTotals.get(pk) : null;
        return `<tr>
        <td><strong>${esc(a.tag)}</strong></td>
        <td>${esc(a.name)}</td>
        <td>${esc(a.category)}</td>
        <td>${esc(a.mobileNo || a.custodian || "—")}</td>
        <td>${esc(a.email || "—")}</td>
        <td>${bdtVal ? fmtBdt(bdtVal) : "—"}</td>
        <td><strong style="color:#0284c7;">${fmtUsdPrecise(rowUsd)}</strong></td>
        <td><strong style="color:#059669;">${pkSum ? fmtUsdPrecise(pkSum.usd) : fmtUsdPrecise(rowUsd)}</strong></td>
        <td><div class="action-row">
          <button class="mini-btn" onclick="openDetail('${esc(a.id)}')">Tag</button>
          <button class="mini-btn" onclick="openEdit('${esc(a.id)}')">Edit</button>
          ${isAdminUser ? `<button class="mini-btn" style="color:#b91c1c;" onclick="deleteAsset('${esc(a.id)}')">Del</button>` : ""}
        </div></td>
      </tr>`;
      }).join("")}</tbody>
      <tfoot>
        <tr style="background:#f0f9ff;font-weight:800;border-top:2px solid #bae6fd;">
          <td colspan="5">AUTO TOTAL (Asset Registry &rarr; Investor Amount &bull; ${list.length} entries)</td>
          <td style="color:#92400e;">${fmtBdt(totalBdt)}</td>
          <td style="color:#0284c7;">${fmtUsdPrecise(totalUsd)}</td>
          <td style="color:#059669;">${uniquePks} Investor(s)</td>
          <td></td>
        </tr>
      </tfoot>
      </table></div>`;
  }
}

function renderMaintenance() {
  const scheduled = state.maintenance.filter(m => m.status === "Scheduled").length;
  const active = state.maintenance.filter(m => m.status === "In Progress").length;
  const spend = state.maintenance.reduce((s, m) => s + Number(m.cost || 0), 0);

  document.getElementById("maintKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Scheduled Checks</div><div class="kpi-value" style="color:#0284c7;">${scheduled}</div></div>
    <div class="kpi-card"><div class="kpi-label">In Progress</div><div class="kpi-value" style="color:#d97706;">${active}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Service Spend</div><div class="kpi-value">${fmtMoney(spend)}</div></div>
  `;

  document.getElementById("maintTableWrap").innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Asset</th><th>Service</th><th>Date</th><th>Cost</th><th>Status</th><th>Notes</th><th>Action</th></tr></thead>
    <tbody>${state.maintenance.map(m => {
      const a = state.assets.find(x => x.id === m.assetId);
      return `<tr>
        <td><strong>${esc(a ? a.name : "Removed")}</strong></td>
        <td>${esc(m.type)}</td><td>${esc(m.date)}</td><td>${fmtMoney(m.cost)}</td>
        <td><span class="status-chip ${m.status === "Completed" ? "st-active" : "st-maint"}">${esc(m.status)}</span></td>
        <td>${esc(m.notes)}</td>
        <td><button class="mini-btn" onclick="toggleMaintDone('${esc(m.id)}')">${m.status === "Completed" ? "Reopen" : "Complete"}</button></td>
      </tr>`;
    }).join("")}</tbody></table></div>`;
}

function renderValuation() {
  const method = document.getElementById("depMethod").value;
  document.getElementById("depMethodBadge").textContent = method === "straight" ? "Straight-Line" : "Double-Declining";

  const years = [0, 1, 2, 3, 4];
  const totals = years.map(y => state.assets.reduce((s, a) => s + calcBookValue(a, method, y), 0));
  const maxVal = Math.max(1, ...totals);
  document.getElementById("forecastChartWrap").innerHTML = `
    <svg viewBox="0 0 420 175" width="100%" height="180" aria-label="5-year forecast chart">
      ${totals.map((v, i) => {
        const h = (v / maxVal) * 110;
        const x = 35 + i * 76;
        const y = 140 - h;
        return `
          <rect x="${x}" y="${y.toFixed(1)}" width="44" height="${h.toFixed(1)}" rx="8" fill="${i === 0 ? "#0284c7" : "#38bdf8"}" />
          <text x="${x + 22}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${fmtMoney(v)}</text>
          <text x="${x + 22}" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">${i === 0 ? "Now" : "+" + i + "Y"}</text>
        `;
      }).join("")}
    </svg>
  `;

  const byLoc = {};
  state.assets.forEach(a => byLoc[a.location || "Unassigned"] = (byLoc[a.location || "Unassigned"] || 0) + Number(a.cost || 0));
  const locEntries = Object.entries(byLoc).sort((a, b) => b[1] - a[1]);
  const topLoc = Math.max(1, ...locEntries.map(([, v]) => v));
  document.getElementById("locationBarsWrap").innerHTML = locEntries.map(([loc, val]) => `
    <div>
      <div class="bar-item-top"><span>${esc(loc)}</span><span>${fmtMoney(val)}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round((val / topLoc) * 100)}%"></div></div>
    </div>
  `).join("") || "<p style='color:#64748b'>No locations yet.</p>";

  document.getElementById("depTableWrap").innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Tag</th><th>Asset</th><th>Original Cost</th><th>Life</th><th>Book Value</th><th>Depreciated</th></tr></thead>
    <tbody>${state.assets.map(a => {
      const book = calcBookValue(a, method);
      return `<tr>
        <td><strong>${esc(a.tag)}</strong></td><td>${esc(a.name)}</td>
        <td>${fmtMoney(a.cost)}</td><td>${esc(a.life || 5)} yrs</td>
        <td><strong style="color:#0284c7;">${fmtMoney(book)}</strong></td>
        <td>${fmtMoney(a.cost - book)}</td>
      </tr>`;
    }).join("")}</tbody></table></div>`;
}

function renderAdminPanel() {
  if (currentProfile?.role !== "admin") return;
  const totalUsers = state.users.length;
  const activeUsers = state.users.filter(u => u.status === "active").length;
  const disabledUsers = totalUsers - activeUsers;
  const totalLogs = state.activityLogs.length;

  document.getElementById("adminKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${totalUsers}</div></div>
    <div class="kpi-card"><div class="kpi-label">Active Users</div><div class="kpi-value" style="color:#059669;">${activeUsers}</div></div>
    <div class="kpi-card"><div class="kpi-label">Disabled Users</div><div class="kpi-value" style="color:#d97706;">${disabledUsers}</div></div>
    <div class="kpi-card"><div class="kpi-label">Logged Events</div><div class="kpi-value" style="color:#0284c7;">${totalLogs}</div></div>
  `;

  const decWrap = document.getElementById("adminDecSummaryWrap");
  if (decWrap) {
    const dec = getDecemberBdtStats();
    decWrap.innerHTML = `
      <div class="kpi-grid" style="margin-bottom:14px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));">
        <div class="kpi-card"><div class="kpi-label">December Entries</div><div class="kpi-value">${dec.entries.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Total December BDT</div><div class="kpi-value" style="color:#92400e;">${fmtBdt(dec.totalBdt)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Auto USD (@ 137 BDT)</div><div class="kpi-value" style="color:#059669;">${fmtUsdPrecise(dec.autoUsd)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Recorded USD ($)</div><div class="kpi-value" style="color:#0284c7;">${fmtUsdPrecise(dec.recordedUsd)}</div></div>
      </div>
      ${dec.entries.length ? `<div class="table-scroll"><table>
        <thead><tr><th>Date</th><th>Mobile No (PK)</th><th>Investor Name</th><th>Type</th><th>BDT (&#2547;)</th><th>Auto USD (@ 137)</th><th>Recorded USD ($)</th></tr></thead>
        <tbody>${dec.entries.map(r => `<tr>
          <td>${esc(r.date || "Dec")}</td>
          <td><strong>${esc(r.mobileNo || "—")}</strong></td>
          <td>${esc(r.investorName || r.name || "—")}</td>
          <td><span class="pill-tag">${esc(String(r.reportType || "investment").toUpperCase())}</span></td>
          <td><strong>${fmtBdt(r.amountBdt || 0)}</strong></td>
          <td><strong style="color:#059669;">${fmtUsdPrecise(Number(r.amountBdt || 0) / BDT_TO_USD_RATE)}</strong></td>
          <td>${fmtUsdPrecise(r.amountUsd ?? r.amount ?? 0)}</td>
        </tr>`).join("")}</tbody></table></div>` : `<p style="margin:0;color:#64748b;">No December entries recorded yet.</p>`}
    `;
  }

  document.getElementById("adminUsersTableWrap").innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Name</th><th>Email</th><th>Linked Mobile (PK)</th><th>Role</th><th>Status</th><th>Last Login</th><th>Added</th><th>Edited</th><th>Actions</th></tr></thead>
    <tbody>${state.users.map(u => {
      const isSelf = u.uid === currentAuthUser?.uid;
      return `<tr>
        <td><strong>${esc(u.displayName)}</strong></td>
        <td>${esc(u.email)}</td>
        <td><strong>${esc(u.mobileNo || "Unlinked")}</strong></td>
        <td><span class="pill-tag">${esc(u.role).toUpperCase()}</span></td>
        <td><span class="status-chip ${u.status === "active" ? "st-active" : "st-retired"}">${esc(u.status)}</span></td>
        <td>${esc(fmtTime(u.lastLoginAt))}</td>
        <td>${u.assetsCreated || 0}</td>
        <td>${u.assetsUpdated || 0}</td>
        <td><div class="action-row">
          <button class="mini-btn" onclick="linkUserMobile('${esc(u.uid)}')">Link Mobile</button>
          ${isSelf ? "<span style='color:#64748b;font-size:12px;'>You (Admin)</span>" : `
            <button class="mini-btn" onclick="toggleUserStatus('${esc(u.uid)}','${u.status === "active" ? "disabled" : "active"}')">${u.status === "active" ? "Disable" : "Activate"}</button>
            <button class="mini-btn" style="color:#b91c1c;" onclick="deleteUserAccount('${esc(u.uid)}','${esc(u.email)}')">Delete</button>
          `}
        </div></td>
      </tr>`;
    }).join("")}</tbody></table></div>`;

  const filterSelect = document.getElementById("filterReportUser");
  const prevFilter = filterSelect.value || "all";
  filterSelect.innerHTML = `<option value="all">All Users</option>` +
    state.users.map(u => `<option value="${esc(u.uid)}">${esc(u.displayName)} (${esc(u.email)})</option>`).join("");
  filterSelect.value = [...filterSelect.options].some(o => o.value === prevFilter) ? prevFilter : "all";

  const selectedUid = filterSelect.value;
  const filteredLogs = state.activityLogs.filter(l => selectedUid === "all" || l.actorUid === selectedUid);
  document.getElementById("adminReportTableWrap").innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Time</th><th>User</th><th>Role</th><th>Action</th><th>Target</th><th>Details</th><th>Delete</th></tr></thead>
    <tbody>${filteredLogs.slice(0, 120).map(l => `<tr>
      <td style="white-space:nowrap;">${esc(fmtTime(l.createdAt))}</td>
      <td><strong>${esc(l.actorName || l.actorEmail)}</strong></td>
      <td><span class="pill-tag">${esc((l.actorRole || "staff").toUpperCase())}</span></td>
      <td><strong>${esc(l.action)}</strong></td>
      <td>${esc(l.entityType || "")} ${esc(l.entityId || "")}</td>
      <td>${esc(l.details || "")}</td>
      <td><button class="mini-btn" style="color:#b91c1c;" onclick="deleteActivityLog('${esc(l.id)}')">Delete</button></td>
    </tr>`).join("") || "<tr><td colspan='7' style='text-align:center;color:#64748b;'>No activity recorded yet.</td></tr>"}</tbody></table></div>`;
}

// GLOBAL ACTION HANDLERS (CALLED FROM INLINE ONCLICK)
window.openDetail = id => {
  const a = getUnifiedAssets().find(x => x.id === id);
  if (!a) return;
  document.getElementById("detailModalBody").innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;">
      <svg viewBox="0 0 110 110" width="110" height="110" style="background:#fff;border:1px solid #bae6fd;border-radius:12px;padding:6px;">
        <rect x="8" y="8" width="26" height="26" fill="#0f172a"/><rect x="13" y="13" width="16" height="16" fill="#fff"/><rect x="17" y="17" width="8" height="8" fill="#0284c7"/>
        <rect x="76" y="8" width="26" height="26" fill="#0f172a"/><rect x="81" y="13" width="16" height="16" fill="#fff"/><rect x="85" y="17" width="8" height="8" fill="#0284c7"/>
        <rect x="8" y="76" width="26" height="26" fill="#0f172a"/><rect x="13" y="81" width="16" height="16" fill="#fff"/><rect x="17" y="85" width="8" height="8" fill="#f59e0b"/>
        <path d="M44 16H64V26H44ZM44 44H68V68H44ZM74 48H98V62H74ZM46 78H96V96H46Z" fill="#0f172a"/>
      </svg>
      <div>
        <span class="pill-tag">GOLD AND RUPA TRADING &bull; SMART ASSET TAG</span>
        <h3 style="margin:8px 0 4px;">${esc(a.name)}</h3>
        <p style="margin:0;color:#64748b;line-height:1.5;">
          Tag: <strong>${esc(a.tag)}</strong> &bull; ${esc(a.category)}<br/>
          Location: ${esc(a.location)} &bull; Custodian: ${esc(a.custodian)}<br/>
          Purchase: ${fmtMoney(a.cost)} (${esc(a.date)}) &bull; Book Value: <strong>${fmtMoney(calcBookValue(a))}</strong><br/>
          ${a.notes ? "Notes: " + esc(a.notes) : ""}
        </p>
      </div>
    </div>
    <div class="modal-actions"><button class="btn-pill btn-pill-primary" onclick="window.print()">Print Asset Tag</button></div>
  `;
  document.getElementById("detailModal").hidden = false;
};

const CUSTOM_CATS_KEY = "gold_and_rupa_custom_categories_v1";

function loadCustomCategories() {
  try {
    const arr = JSON.parse(localStorage.getItem(CUSTOM_CATS_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function syncAssetCategoryOptions(selectedVal = "") {
  const sel = document.getElementById("assetCategory");
  if (!sel) return;
  const base = [
    "Gold Trading",
    "Rupa Trading",
    "Oil Trading",
    "Software Development and Selling",
    "Online Business & Commodity Trading",
    "Academic Courses Development and Selling",
    "Land Selling and Flat Share Selling",
    "Agri"
  ];
  const fromAssets = state.assets.map(a => a.category).filter(Boolean);
  const allCats = [...new Set([...base, ...loadCustomCategories(), ...fromAssets])];
  sel.innerHTML = allCats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  if (selectedVal && allCats.includes(selectedVal)) sel.value = selectedVal;
}

window.openEdit = id => {
  const a = getUnifiedAssets().find(x => x.id === id);
  if (!a) return;
  document.getElementById("assetModalTitle").textContent = "Edit Investor / Asset";
  document.getElementById("assetEditId").value = a.id;
  document.getElementById("assetName").value = a.name || "";
  document.getElementById("assetMobileNo").value = a.mobileNo || a.custodian || "";
  document.getElementById("assetEmail").value = a.email || "";
  document.getElementById("assetAmountBdt").value = a.amountBdt ?? 0;
  document.getElementById("assetCost").value = getRowEffectiveUsd(a);
  syncAssetCategoryOptions(a.category);
  document.getElementById("assetTag").value = a.tag || "";
  document.getElementById("assetStatus").value = a.status || "Active";
  document.getElementById("assetDate").value = a.date || new Date().toISOString().slice(0, 10);
  document.getElementById("assetLife").value = a.life || 5;
  const assetOwnerEl = document.getElementById("assetOwnerUid");
  if (assetOwnerEl) assetOwnerEl.value = a.ownerUid || "";
  document.getElementById("assetModal").hidden = false;
};

window.deleteAsset = async id => {
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can delete");
    return;
  }
  const a = getUnifiedAssets().find(x => x.id === id);
  try {
    if (state.assets.some(x => x.id === id)) {
      await deleteDoc(doc(db, "assets", id));
    }
    const repId = state.reportEntries.some(r => r.id === id) ? id : ("rep_" + id);
    if (state.reportEntries.some(r => r.id === repId)) {
      await deleteDoc(doc(db, "reportEntries", repId));
    }
    await logActivity("ASSET_DELETE", "assets", id, `Deleted ${a ? a.tag + " " + a.name : id}`);
    toast("Deleted from cloud");
  } catch (err) {
    toast("Error: " + err.message);
  }
};

window.deleteActivityLog = async id => {
  if (currentProfile?.role !== "admin" || !adminPanelUnlocked) {
    toast("Only unlocked Admin can delete activity logs");
    return;
  }
  if (!id) {
    toast("Missing activity log ID");
    return;
  }
  try {
    await deleteDoc(doc(db, "activityLogs", id));
    state.activityLogs = state.activityLogs.filter(x => x.id !== id);
    renderAdminPanel();
    toast("Activity log deleted");
  } catch (err) {
    toast("Delete failed: " + err.message);
  }
};

window.toggleMaintDone = async id => {
  const m = state.maintenance.find(x => x.id === id);
  if (!m) return;
  const nextStatus = m.status === "Completed" ? "Scheduled" : "Completed";
  try {
    await updateDoc(doc(db, "maintenance", id), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
      updatedByUid: currentAuthUser.uid,
      updatedByName: currentProfile.displayName
    });
    await logActivity("MAINT_UPDATE", "maintenance", id, `Set ticket status to ${nextStatus}`);
    toast("Service ticket updated");
  } catch (err) {
    toast("Error: " + err.message);
  }
};

window.toggleUserStatus = async (uid, nextStatus) => {
  if (currentProfile?.role !== "admin") return;
  try {
    await updateDoc(doc(db, "users", uid), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
      updatedBy: currentAuthUser.uid
    });
    await logActivity("USER_" + nextStatus.toUpperCase(), "users", uid, `Set user status to ${nextStatus}`);
    toast("User status updated to " + nextStatus);
  } catch (err) {
    toast("Error: " + err.message);
  }
};

window.linkUserMobile = async uid => {
  if (currentProfile?.role !== "admin") return;
  const u = state.users.find(x => x.uid === uid);
  const entered = window.prompt("Enter Linked Investor Mobile No (Primary Key) for " + (u?.displayName || u?.email || uid) + ":", u?.mobileNo || "");
  if (entered === null) return;
  const mobileNo = entered.trim().slice(0, 24);
  try {
    await updateDoc(doc(db, "users", uid), {
      mobileNo,
      updatedAt: serverTimestamp(),
      updatedBy: currentAuthUser.uid
    });
    await logActivity("USER_LINK_MOBILE", "users", uid, `Linked Mobile PK "${mobileNo}" to ${u?.email || uid}`);
    toast(mobileNo ? `Linked Mobile PK: ${mobileNo}` : "Cleared linked Mobile PK");
  } catch (err) {
    toast("Error: " + err.message);
  }
};

window.deleteUserAccount = async (uid, email) => {
  if (currentProfile?.role !== "admin" || uid === currentAuthUser?.uid) return;
  try {
    await deleteDoc(doc(db, "users", uid));
    await logActivity("USER_DELETE", "users", uid, `Removed user ${email}`);
    toast("User removed & access revoked");
  } catch (err) {
    toast("Error: " + err.message);
  }
};

function openAddAsset() {
  document.getElementById("assetModalTitle").textContent = "New Asset / Investor";
  document.getElementById("assetForm").reset();
  document.getElementById("assetEditId").value = "";
  syncAssetCategoryOptions();
  document.getElementById("assetTag").value = "GRT-AST-" + (1001 + state.assets.length);
  document.getElementById("assetStatus").value = "Active";
  document.getElementById("assetDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("assetLife").value = "5";
  const mobEl = document.getElementById("assetMobileNo");
  if (mobEl && currentProfile?.role !== "admin" && currentProfile?.mobileNo) {
    mobEl.value = currentProfile.mobileNo;
  }
  document.getElementById("assetModal").hidden = false;
}

function openMaintModal() {
  document.getElementById("maintAssetSelect").innerHTML = state.assets.map(a => `<option value="${esc(a.id)}">${esc(a.tag)} — ${esc(a.name)}</option>`).join("");
  document.getElementById("maintDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("maintModal").hidden = false;
}

function openDrawer() {
  document.getElementById("leftSidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("show");
}

function closeDrawer() {
  document.getElementById("leftSidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
}

// EVENT LISTENERS
document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchView(b.dataset.view)));
document.querySelectorAll("[data-jump]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.jump)));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.close).hidden = true));
document.querySelectorAll(".seg-btn[data-range]").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".seg-btn[data-range]").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  chartRange = b.dataset.range;
  renderDashboard();
}));

document.getElementById("btnAddAsset").addEventListener("click", openAddAsset);
document.getElementById("btnQuickAddTop")?.addEventListener("click", openAddAsset);
document.getElementById("btnLogMaintLeft")?.addEventListener("click", openMaintModal);
document.getElementById("btnAddMaint").addEventListener("click", openMaintModal);
document.getElementById("btnBackupJson")?.addEventListener("click", () => document.getElementById("backupModal").hidden = false);
document.getElementById("openSidebarBtn").addEventListener("click", openDrawer);
document.getElementById("closeSidebarBtn").addEventListener("click", closeDrawer);
document.getElementById("sidebarBackdrop").addEventListener("click", closeDrawer);
document.getElementById("btnSignOut").addEventListener("click", async () => {
  userLoggedOutExplicitly = true;
  localStorage.removeItem(PROFILE_CACHE_KEY);
  localStorage.removeItem(VIEW_KEY);
  localStorage.removeItem(REPORT_TYPE_KEY);
  sessionStorage.removeItem(LOGIN_SESSION_KEY);
  try {
    await signOut(auth);
  } finally {
    userLoggedOutExplicitly = false;
    exitToAuthGate();
  }
});

document.querySelectorAll("[data-coming-soon]").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.comingSoon;
    document.getElementById("comingSoonDivision").textContent = name;
    document.getElementById("comingSoonTitle").textContent = name;
    document.getElementById("comingSoonModal").hidden = false;
    closeDrawer();
    toast(name + " — COMING SOON");
  });
});

function toggleLang() {
  currentLang = currentLang === "en" ? "bn" : "en";
  localStorage.setItem(LANG_KEY, currentLang);
  // EXECUTIVE OVERVIEW ADMIN FORM EVENT HANDLERS
document.getElementById("execMonthFilter")?.addEventListener("change", renderDashboard);

document.getElementById("btnToggleExecAdminForm")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const card = document.getElementById("execAdminFormCard");
  const open = card.hidden;
  card.hidden = !open;
  if (open && !document.getElementById("execMonthKey").value) {
    resetExecForm();
  }
  renderExecAdminHistory();
});

document.getElementById("btnExecNewMonth")?.addEventListener("click", () => resetExecForm());

document.getElementById("execMonthKey")?.addEventListener("change", e => {
  const mk = e.target.value;
  if (mk) document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
});

document.getElementById("execInvBdt")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdt = Number(document.getElementById("execInvBdt")?.value || 0);
  if (document.getElementById("execInvBdt").value !== "") {
    document.getElementById("execInvUsd").value = (bdt / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

document.getElementById("execRate")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdtEl = document.getElementById("execInvBdt");
  if (bdtEl && bdtEl.value !== "") {
    document.getElementById("execInvUsd").value = (Number(bdtEl.value || 0) / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

["execInvUsd", "execProfitBdt", "execRiskFundBdt"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateExecFormUsdHints);
});

document.getElementById("btnExecAutofill")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const mk = document.getElementById("execMonthKey").value || new Date().toISOString().slice(0, 7);
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const unified = getUnifiedAssets();
  const invBdt = unified.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const invUsd = unified.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  document.getElementById("execMonthKey").value = mk;
  if (!document.getElementById("execMonthName").value.trim()) {
    document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
  }
  document.getElementById("execInvBdt").value = invBdt.toFixed(2);
  document.getElementById("execInvUsd").value = (invUsd > 0 ? invUsd : invBdt / rate).toFixed(2);
  updateExecFormUsdHints();
  toast("Pulled Asset Registry investment totals into Executive Overview form");
});

document.getElementById("execOverviewForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can update Executive Overview");
    return;
  }
  const monthKey = document.getElementById("execMonthKey").value.trim().slice(0, 20);
  const docId = document.getElementById("execEditId").value || monthKey || ("exec_" + Date.now());
  const monthName = (document.getElementById("execMonthName").value.trim() || formatMonthNameFromKey(monthKey) || monthKey).slice(0, 60);
  const rateUsdToBdt = Math.max(0.01, Number(document.getElementById("execRate").value || BDT_TO_USD_RATE));
  const totalInvestmentBdt = Number(document.getElementById("execInvBdt").value || 0);
  const rawInvUsd = Number(document.getElementById("execInvUsd").value || 0);
  const totalInvestmentUsd = rawInvUsd > 0 ? rawInvUsd : Number((totalInvestmentBdt / rateUsdToBdt).toFixed(2));
  const actualProfitBdt = Number(document.getElementById("execProfitBdt").value || 0);
  const actualProfitUsd = Number((actualProfitBdt / rateUsdToBdt).toFixed(2));
  const totalRiskFundBdt = Number(document.getElementById("execRiskFundBdt").value || 0);
  const totalRiskFundUsd = Number((totalRiskFundBdt / rateUsdToBdt).toFixed(2));
  const notes = document.getElementById("execNotes").value.trim().slice(0, 500);

  const payload = {
    id: docId,
    monthKey,
    monthName,
    totalInvestmentBdt,
    totalInvestmentUsd,
    rateUsdToBdt,
    actualProfitBdt,
    actualProfitUsd,
    totalRiskFundBdt,
    totalRiskFundUsd,
    notes,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    const exists = state.executiveOverview.some(x => x.id === docId);
    if (exists) {
      await updateDoc(doc(db, "executiveOverview", docId), payload);
      await logActivity("EXEC_OVERVIEW_EDIT", "executiveOverview", docId, `Updated ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview updated for all users");
    } else {
      await setDoc(doc(db, "executiveOverview", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await logActivity("EXEC_OVERVIEW_ADD", "executiveOverview", docId, `Published ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview published to all users");
    }
    resetExecForm();
    selectExecMonth(docId);
  } catch (err) {
    toast("Executive save error: " + err.message);
  }
});

applyLanguage();
  toast(currentLang === "bn" ? "বাংলা ভাষা চালু হয়েছে" : "Switched to English");
}
document.getElementById("btnLangToggle").addEventListener("click", toggleLang);
document.getElementById("btnAuthLang").addEventListener("click", toggleLang);

document.getElementById("btnModeTable").addEventListener("click", () => { inventoryMode = "table"; renderInventory(); });
document.getElementById("btnModeCards").addEventListener("click", () => { inventoryMode = "cards"; renderInventory(); });
document.getElementById("globalSearch").addEventListener("input", () => {
  if (currentView !== "inventory") switchView("inventory");
  else renderInventory();
});
document.getElementById("filterCategory").addEventListener("change", renderInventory);
document.getElementById("filterStatus").addEventListener("change", renderInventory);
document.getElementById("sortAssets").addEventListener("change", renderInventory);
document.getElementById("depMethod").addEventListener("change", renderValuation);
document.getElementById("filterReportUser").addEventListener("change", renderAdminPanel);

document.getElementById("btnAddAssetCategory")?.addEventListener("click", () => {
  const input = document.getElementById("newAssetCategoryInput");
  const val = input.value.trim().slice(0, 100);
  if (!val) {
    toast("Please type a category name first");
    return;
  }
  const custom = loadCustomCategories();
  if (!custom.includes(val)) {
    custom.push(val);
    localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(custom));
  }
  syncAssetCategoryOptions(val);
  input.value = "";
  toast("Category added: " + val);
});

document.getElementById("assetAmountBdt")?.addEventListener("input", e => {
  const bdt = Number(e.target.value || 0);
  const costEl = document.getElementById("assetCost");
  if (costEl && e.target.value !== "") {
    costEl.value = (bdt / BDT_TO_USD_RATE).toFixed(2);
  }
});

document.getElementById("assetForm").addEventListener("submit", async e => {
  e.preventDefault();
  const editId = document.getElementById("assetEditId").value;
  const docId = editId || "a" + Date.now();
  const mobileNo = document.getElementById("assetMobileNo").value.trim().slice(0, 24);
  const email = document.getElementById("assetEmail").value.trim().toLowerCase();
  const amountBdt = Number(document.getElementById("assetAmountBdt").value || 0);
  const rawUsd = Number(document.getElementById("assetCost").value || 0);
  const amountUsd = rawUsd > 0 ? rawUsd : (amountBdt > 0 ? Number((amountBdt / BDT_TO_USD_RATE).toFixed(2)) : 0);
  const investorName = document.getElementById("assetName").value.trim().slice(0, 200);
  const category = document.getElementById("assetCategory").value;
  const dateStr = document.getElementById("assetDate").value || new Date().toISOString().slice(0, 10);
  const selectedOwnerUid = document.getElementById("assetOwnerUid")?.value || "";
  const existingAsset = editId ? state.assets.find(x => x.id === editId) : null;
  const ownerUid = editId && currentProfile?.role !== "admin"
    ? (existingAsset?.ownerUid || currentAuthUser.uid)
    : resolveOwnerUid(selectedOwnerUid, mobileNo);

  const payload = {
    id: docId,
    name: investorName,
    tag: document.getElementById("assetTag").value.trim() || ("GRT-AST-" + (1001 + state.assets.length)),
    category,
    status: document.getElementById("assetStatus").value || "Active",
    cost: amountUsd,
    amountBdt,
    mobileNo,
    email,
    date: dateStr,
    life: Number(document.getElementById("assetLife").value || 5),
    location: category,
    custodian: mobileNo,
    ownerUid,
    notes: email ? `BDT ${amountBdt} | Email: ${email}` : `BDT ${amountBdt}`,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    if (editId) {
      if (state.assets.some(a => a.id === docId)) {
        await updateDoc(doc(db, "assets", docId), payload);
      } else {
        await setDoc(doc(db, "assets", docId), {
          ...payload,
          createdAt: serverTimestamp(),
          createdByUid: currentAuthUser.uid,
          createdByName: currentProfile.displayName
        });
      }
      const repId = state.reportEntries.some(r => r.id === docId) ? docId : ("rep_" + docId);
      if (state.reportEntries.some(r => r.id === repId)) {
        await updateDoc(doc(db, "reportEntries", repId), {
          mobileNo,
          investorName,
          sector: category,
          amount: amountUsd,
          amountBdt,
          amountUsd,
          email,
          date: dateStr,
          reference: payload.tag,
          updatedAt: serverTimestamp(),
          updatedByUid: currentAuthUser.uid,
          updatedByName: currentProfile.displayName
        });
      }
      await updateDoc(doc(db, "users", currentAuthUser.uid), { assetsUpdated: increment(1) });
      await logActivity("ASSET_EDIT", "assets", docId, `Updated ${payload.name} (${mobileNo})`);
      toast("Updated in cloud");
    } else {
      await setDoc(doc(db, "assets", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      // Also mirror into reportEntries so 1. Investment Report (PK: Mobile No) updates automatically
      const repId = "rep_" + docId;
      await setDoc(doc(db, "reportEntries", repId), {
        id: repId,
        mobileNo,
        reportType: "investment",
        investorName,
        sector: category,
        amount: amountUsd,
        amountBdt,
        amountUsd,
        email,
        date: dateStr,
        status: "Active",
        reference: payload.tag,
        ownerUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName,
        updatedByUid: currentAuthUser.uid,
        updatedByName: currentProfile.displayName
      });
      await updateDoc(doc(db, "users", currentAuthUser.uid), { assetsCreated: increment(1) });
      await logActivity("ASSET_ADD", "assets", docId, `Added ${investorName} (${mobileNo}) — ${category} | BDT ${amountBdt} / USD ${amountUsd}`);
      toast("Added & synced to cloud");
    }
    document.getElementById("assetModal").hidden = true;
  } catch (err) {
    toast("Save error: " + err.message);
  }
});

document.getElementById("maintForm").addEventListener("submit", async e => {
  e.preventDefault();
  const docId = "m" + Date.now();
  const payload = {
    id: docId,
    assetId: document.getElementById("maintAssetSelect").value,
    type: document.getElementById("maintType").value,
    status: document.getElementById("maintStatus").value,
    date: document.getElementById("maintDate").value,
    cost: Number(document.getElementById("maintCost").value || 0),
    notes: document.getElementById("maintNotes").value.trim().slice(0, 2000),
    ownerUid: currentAuthUser.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdByUid: currentAuthUser.uid,
    createdByName: currentProfile.displayName
  };
  try {
    await setDoc(doc(db, "maintenance", docId), payload);
    await updateDoc(doc(db, "users", currentAuthUser.uid), { ticketsLogged: increment(1) });
    await logActivity("MAINT_ADD", "maintenance", docId, `${payload.type} (${payload.status})`);
    document.getElementById("maintModal").hidden = true;
    toast("Service ticket synced to cloud");
  } catch (err) {
    toast("Ticket error: " + err.message);
  }
});

// ADMIN PANEL: CREATE AUTHORIZED USER USING SECONDARY APP INSTANCE
document.getElementById("adminAddUserForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (currentProfile?.role !== "admin") return;
  const displayName = document.getElementById("newUserName").value.trim().slice(0, 120);
  const email = document.getElementById("newUserEmail").value.trim().toLowerCase();
  const password = document.getElementById("newUserPassword").value;
  const role = document.getElementById("newUserRole").value;
  const mobileNo = (document.getElementById("newUserMobileNo")?.value || "").trim().slice(0, 24);
  const btn = document.getElementById("btnCreateUser");
  btn.disabled = true;
  try {
    const secondaryApp = getApps().find(a => a.name === "AdminUserCreator") || initializeApp(firebaseConfig, "AdminUserCreator");
    const secondaryAuth = getAuth(secondaryApp);
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email, password);
    const newUid = cred.user.uid;
    await signOut(secondaryAuth);

    await setDoc(doc(db, "users", newUid), {
      uid: newUid,
      email,
      displayName,
      role,
      status: "active",
      mobileNo,
      assetsCreated: 0,
      assetsUpdated: 0,
      ticketsLogged: 0,
      createdAt: serverTimestamp(),
      createdBy: currentAuthUser.uid
    });
    await logActivity("USER_ADD", "users", newUid, `Created ${role} user ${displayName} (${email})${mobileNo ? " PK:" + mobileNo : ""}`);
    document.getElementById("adminAddUserForm").reset();
    toast("User created & authorized: " + email);
  } catch (err) {
    toast("User create failed: " + err.message);
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("btnSeedSampleAssets").addEventListener("click", async () => {
  if (currentProfile?.role !== "admin") return;
  try {
    await seedStarterData();
  } catch (err) {
    toast("Error: " + err.message);
  }
});

document.getElementById("btnExportCsv")?.addEventListener("click", () => {
  const rows = [["Tag", "Name", "Category", "Status", "Cost", "Date", "Location", "Custodian", "Notes"]];
  state.assets.forEach(a => rows.push([a.tag, a.name, a.category, a.status, a.cost, a.date, a.location, a.custodian, a.notes || ""]));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-trading-assets.csv" }).click();
  URL.revokeObjectURL(url);
  toast("CSV report downloaded");
});

document.getElementById("btnExportUserReport").addEventListener("click", () => {
  const rows = [
    ["USER SUMMARY"],
    ["Name", "Email", "Role", "Status", "Last Login", "Assets Added", "Assets Edited", "Tickets Logged"]
  ];
  state.users.forEach(u => rows.push([u.displayName, u.email, u.role, u.status, fmtTime(u.lastLoginAt), u.assetsCreated || 0, u.assetsUpdated || 0, u.ticketsLogged || 0]));
  rows.push([], ["ACTIVITY AUDIT LOG"], ["Time", "User", "Email", "Role", "Action", "Target", "Details"]);
  state.activityLogs.forEach(l => rows.push([fmtTime(l.createdAt), l.actorName, l.actorEmail, l.actorRole, l.action, `${l.entityType} ${l.entityId}`, l.details]));
  const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-user-report.csv" }).click();
  URL.revokeObjectURL(url);
  toast("All User Report CSV downloaded");
});

document.getElementById("btnDownloadJson").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ assets: state.assets, maintenance: state.maintenance, reportEntries: state.reportEntries }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-cloud-backup.json" }).click();
  URL.revokeObjectURL(url);
  toast("Cloud JSON backup downloaded");
});

// REPORTS MODULE (PRIMARY KEY = MOBILE NO)
const REPORT_TITLES = {
  investment: "1. Investment Report (PK: Mobile No)",
  pnl: "2. Monthly Profit & Loss (PK: Mobile No)",
  payment: "3. Payment Report (PK: Mobile No)",
  distribution: "4. Profit Distribution (PK: Mobile No)",
  deposit: "5. Deposit Amount (PK: Mobile No)"
};

function normalizeMobile(m) {
  return String(m || "").replace(/[\s\-()]/g, "").toLowerCase();
}

function findInvestorByMobile(mobileNo) {
  const norm = normalizeMobile(mobileNo);
  if (!norm) return null;
  return (
    state.reportEntries.find(r => r.reportType === "investment" && normalizeMobile(r.mobileNo) === norm) ||
    state.reportEntries.find(r => normalizeMobile(r.mobileNo) === norm) ||
    state.assets.find(a => normalizeMobile(a.mobileNo || a.custodian) === norm) ||
    null
  );
}

function syncKnownMobileDatalist() {
  const dl = document.getElementById("knownMobileList");
  if (!dl) return;
  const map = new Map();
  [...state.reportEntries, ...state.assets].forEach(item => {
    const m = (item.mobileNo || "").trim();
    if (!m || m.length < 6) return;
    if (!map.has(m)) {
      map.set(m, item.investorName || item.name || "");
    }
  });
  dl.innerHTML = [...map.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([m, name]) => `<option value="${esc(m)}">${esc(name)}</option>`)
    .join("");
}

function openReportType(type) {
  currentReportType = type || "investment";
  if (VALID_REPORT_TYPES.includes(currentReportType)) {
    localStorage.setItem(REPORT_TYPE_KEY, currentReportType);
  }
  document.querySelectorAll(".nav-sub-btn").forEach(b => b.classList.toggle("active", b.dataset.report === currentReportType));
  document.querySelectorAll(".report-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.reportTab === currentReportType));
  switchView("reports");
}

window.openReportsForMobile = mobileNo => {
  const filterInput = document.getElementById("reportMobileFilter");
  const select = document.getElementById("reportMobileSelect");
  if (filterInput) filterInput.value = "";
  openReportType(currentReportType || "investment");
  if (select && [...select.options].some(o => o.value === mobileNo)) {
    select.value = mobileNo;
  } else if (filterInput) {
    filterInput.value = mobileNo || "";
  }
  renderReports();
};

function getFilteredReportEntries() {
  const typed = (document.getElementById("reportMobileFilter")?.value || "").trim().toLowerCase();
  const cleanTyped = normalizeMobile(typed);
  const picked = document.getElementById("reportMobileSelect")?.value || "all";
  return state.reportEntries.filter(r => {
    const m = (r.mobileNo || "").toLowerCase();
    const cleanM = normalizeMobile(r.mobileNo);
    const matchTyped = !typed || m.includes(typed) || (cleanTyped && cleanM.includes(cleanTyped));
    const matchPicked = picked === "all" || r.mobileNo === picked || normalizeMobile(r.mobileNo) === normalizeMobile(picked);
    return matchTyped && matchPicked;
  });
}

function renderReports() {
  const heading = document.getElementById("reportActiveHeading");
  if (!heading) return;
  heading.textContent = REPORT_TITLES[currentReportType] || REPORT_TITLES.investment;
  document.querySelectorAll(".report-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.reportTab === currentReportType));
  document.querySelectorAll(".nav-sub-btn").forEach(b => b.classList.toggle("active", b.dataset.report === currentReportType));
  syncKnownMobileDatalist();

  // Populate Quick Select Mobile No dropdown (Primary Key list)
  const select = document.getElementById("reportMobileSelect");
  const prevVal = select.value || "all";
  const allMobiles = [
    ...state.reportEntries.map(r => (r.mobileNo || "").trim()),
    ...state.assets.map(a => (a.mobileNo || "").trim())
  ].filter(m => m.length >= 6);
  const uniqueMobiles = [...new Set(allMobiles)].sort();
  select.innerHTML = `<option value="all">All Mobile Numbers (${uniqueMobiles.length})</option>` +
    uniqueMobiles.map(m => {
      const sample = findInvestorByMobile(m);
      const labelName = sample?.investorName || sample?.name || "";
      return `<option value="${esc(m)}">${esc(m)}${labelName ? " — " + esc(labelName) : ""}</option>`;
    }).join("");
  select.value = uniqueMobiles.includes(prevVal) ? prevVal : "all";

  const scopedAllTypes = getFilteredReportEntries();
  const sumByType = t => scopedAllTypes.filter(r => r.reportType === t).reduce((s, r) => s + Number(r.amount || 0), 0);

  // Primary Key Profile Summary when scoped to a single Mobile No
  const pkSummaryEl = document.getElementById("reportPkSummary");
  if (pkSummaryEl) {
    const typed = (document.getElementById("reportMobileFilter")?.value || "").trim();
    const scopedMobiles = [...new Set(scopedAllTypes.map(r => r.mobileNo).filter(Boolean))];
    const activePk = select.value !== "all" ? select.value : (typed && scopedMobiles.length === 1 ? scopedMobiles[0] : "");
    if (activePk) {
      const profile = findInvestorByMobile(activePk);
      const countByType = t => scopedAllTypes.filter(r => r.reportType === t).length;
      pkSummaryEl.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:#0369a1;letter-spacing:0.05em;">PRIMARY KEY PROFILE &bull; MOBILE NO</div>
            <div style="font-size:1.05rem;font-weight:800;color:#0f172a;margin-top:2px;">${esc(activePk)} &mdash; ${esc(profile?.investorName || profile?.name || "Investor")}</div>
            <div style="font-size:13px;color:#475569;margin-top:2px;">
              Sector: <strong>${esc(profile?.sector || profile?.category || "—")}</strong> &bull;
              Email: <strong>${esc(profile?.email || "Not provided")}</strong>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span class="pill-tag">Inv: ${countByType("investment")}</span>
            <span class="pill-tag">P&amp;L: ${countByType("pnl")}</span>
            <span class="pill-tag">Pay: ${countByType("payment")}</span>
            <span class="pill-tag">Dist: ${countByType("distribution")}</span>
            <span class="pill-tag">Dep: ${countByType("deposit")}</span>
            <button class="mini-btn" type="button" onclick="clearReportMobileFilter()">Show All</button>
          </div>
        </div>
      `;
      pkSummaryEl.hidden = false;
    } else {
      pkSummaryEl.hidden = true;
    }
  }

  document.getElementById("reportKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Total Investment</div><div class="kpi-value" style="color:#0284c7;">${fmtMoney(sumByType("investment"))}</div></div>
    <div class="kpi-card"><div class="kpi-label">Monthly Profit &amp; Loss</div><div class="kpi-value" style="color:${sumByType("pnl") >= 0 ? "#059669" : "#dc2626"};">${fmtMoney(sumByType("pnl"))}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Payments</div><div class="kpi-value">${fmtMoney(sumByType("payment"))}</div></div>
    <div class="kpi-card"><div class="kpi-label">Profit Distributed</div><div class="kpi-value" style="color:#d97706;">${fmtMoney(sumByType("distribution"))}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Deposit</div><div class="kpi-value" style="color:#0369a1;">${fmtMoney(sumByType("deposit"))}</div></div>
  `;

  const rows = scopedAllTypes.filter(r => r.reportType === currentReportType);
  const wrap = document.getElementById("reportTableWrap");
  if (!rows.length) {
    wrap.innerHTML = `<p style="text-align:center;padding:24px;color:#64748b;">No entries found for <strong>${esc(REPORT_TITLES[currentReportType])}</strong>. Click <strong>+ Add Entry (Mobile No)</strong> to record one.</p>`;
    return;
  }

  let headers = "";
  let body = "";
  const isAdminUser = currentProfile?.role === "admin";
  const delBtn = id => isAdminUser ? `<button class="mini-btn" style="color:#b91c1c;" onclick="deleteReportEntry('${esc(id)}')">Del</button>` : "";
  if (currentReportType === "investment") {
    headers = "<th>Mobile No (PK)</th><th>Investor Name</th><th>Sector</th><th>Date</th><th>Amount</th><th>Status</th><th>Reference</th><th>Actions</th>";
    body = rows.map(r => `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td><td>${esc(r.investorName)}</td><td>${esc(r.sector || "—")}</td>
      <td>${esc(r.date)}</td><td><strong>${fmtMoney(r.amount)}</strong></td>
      <td><span class="status-chip st-active">${esc(r.status)}</span></td><td>${esc(r.reference || "—")}</td>
      <td><div class="action-row"><button class="mini-btn" onclick="editReportEntry('${esc(r.id)}')">Edit</button>${delBtn(r.id)}</div></td>
    </tr>`).join("");
  } else if (currentReportType === "pnl") {
    headers = "<th>Mobile No (PK)</th><th>Investor Name</th><th>Month</th><th>Revenue</th><th>Expense</th><th>Net P&amp;L</th><th>Status</th><th>Actions</th>";
    body = rows.map(r => `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td><td>${esc(r.investorName)}</td><td>${esc(r.month || r.date)}</td>
      <td>${fmtMoney(r.revenue || 0)}</td><td>${fmtMoney(r.expense || 0)}</td>
      <td><strong style="color:${Number(r.amount) >= 0 ? "#059669" : "#dc2626"};">${fmtMoney(r.amount)}</strong></td>
      <td><span class="status-chip ${Number(r.amount) >= 0 ? "st-active" : "st-maint"}">${esc(r.status)}</span></td>
      <td><div class="action-row"><button class="mini-btn" onclick="editReportEntry('${esc(r.id)}')">Edit</button>${delBtn(r.id)}</div></td>
    </tr>`).join("");
  } else if (currentReportType === "payment") {
    headers = "<th>Mobile No (PK)</th><th>Investor Name</th><th>Date</th><th>Method</th><th>Amount</th><th>Status</th><th>Reference</th><th>Actions</th>";
    body = rows.map(r => `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td><td>${esc(r.investorName)}</td><td>${esc(r.date)}</td>
      <td>${esc(r.paymentMethod || "—")}</td><td><strong>${fmtMoney(r.amount)}</strong></td>
      <td><span class="status-chip ${r.status === "Paid" ? "st-active" : "st-maint"}">${esc(r.status)}</span></td><td>${esc(r.reference || "—")}</td>
      <td><div class="action-row"><button class="mini-btn" onclick="editReportEntry('${esc(r.id)}')">Edit</button>${delBtn(r.id)}</div></td>
    </tr>`).join("");
  } else if (currentReportType === "deposit") {
    headers = "<th>Mobile No (PK)</th><th>Investor Name</th><th>Date</th><th>Method</th><th>Deposit Amount</th><th>Status</th><th>Reference</th><th>Actions</th>";
    body = rows.map(r => `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td><td>${esc(r.investorName)}</td><td>${esc(r.date)}</td>
      <td>${esc(r.paymentMethod || "—")}</td><td><strong style="color:#0369a1;">${fmtMoney(r.amount)}</strong></td>
      <td><span class="status-chip st-active">${esc(r.status)}</span></td><td>${esc(r.reference || "—")}</td>
      <td><div class="action-row"><button class="mini-btn" onclick="editReportEntry('${esc(r.id)}')">Edit</button>${delBtn(r.id)}</div></td>
    </tr>`).join("");
  } else {
    headers = "<th>Mobile No (PK)</th><th>Investor Name</th><th>Month</th><th>Share %</th><th>Distributed Profit</th><th>Status</th><th>Reference</th><th>Actions</th>";
    body = rows.map(r => `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td><td>${esc(r.investorName)}</td><td>${esc(r.month || r.date)}</td>
      <td>${Number(r.sharePercent || 0)}%</td><td><strong style="color:#d97706;">${fmtMoney(r.amount)}</strong></td>
      <td><span class="status-chip st-active">${esc(r.status)}</span></td><td>${esc(r.reference || "—")}</td>
      <td><div class="action-row"><button class="mini-btn" onclick="editReportEntry('${esc(r.id)}')">Edit</button>${delBtn(r.id)}</div></td>
    </tr>`).join("");
  }

  wrap.innerHTML = `<div class="table-scroll"><table><thead><tr>${headers}</tr></thead><tbody>${body}</tbody></table></div>`;
}

window.clearReportMobileFilter = () => {
  const filterInput = document.getElementById("reportMobileFilter");
  const select = document.getElementById("reportMobileSelect");
  if (filterInput) filterInput.value = "";
  if (select) select.value = "all";
  renderReports();
};

function autofillReportByMobile(mobileNo) {
  const match = findInvestorByMobile(mobileNo);
  if (!match) return;
  const nameEl = document.getElementById("repInvestorName");
  const emailEl = document.getElementById("repEmail");
  const sectorEl = document.getElementById("repSector");
  const invName = match.investorName || match.name || "";
  const invEmail = match.email || "";
  const invSector = match.sector || match.category || "";
  if (nameEl && (!nameEl.value.trim() || nameEl.dataset.autofilled === "1") && invName) {
    nameEl.value = invName;
    nameEl.dataset.autofilled = "1";
  }
  if (emailEl && (!emailEl.value.trim() || emailEl.dataset.autofilled === "1") && invEmail) {
    emailEl.value = invEmail;
    emailEl.dataset.autofilled = "1";
  }
  if (sectorEl && (!sectorEl.value.trim() || sectorEl.dataset.autofilled === "1") && invSector) {
    sectorEl.value = invSector;
    sectorEl.dataset.autofilled = "1";
  }
}

function openReportModal(presetType) {
  syncKnownMobileDatalist();
  document.getElementById("reportModalTitle").textContent = "Add Report Entry (Primary Key: Mobile No)";
  document.getElementById("reportForm").reset();
  document.getElementById("reportEditId").value = "";
  ["repInvestorName", "repEmail", "repSector"].forEach(id => {
    const el = document.getElementById(id);
    if (el) delete el.dataset.autofilled;
  });
  document.getElementById("repType").value = presetType || currentReportType;
  document.getElementById("repDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("repMonth").value = new Date().toISOString().slice(0, 7);
  const activeMobile = document.getElementById("reportMobileSelect")?.value;
  if (activeMobile && activeMobile !== "all") {
    document.getElementById("repMobileNo").value = activeMobile;
    autofillReportByMobile(activeMobile);
  } else if (currentProfile?.role !== "admin" && currentProfile?.mobileNo) {
    document.getElementById("repMobileNo").value = currentProfile.mobileNo;
    autofillReportByMobile(currentProfile.mobileNo);
  }
  document.getElementById("reportModal").hidden = false;
}

window.editReportEntry = id => {
  syncKnownMobileDatalist();
  const r = state.reportEntries.find(x => x.id === id);
  if (!r) return;
  document.getElementById("reportModalTitle").textContent = "Edit Report Entry (PK: " + r.mobileNo + ")";
  document.getElementById("reportEditId").value = r.id;
  document.getElementById("repMobileNo").value = r.mobileNo;
  document.getElementById("repType").value = r.reportType;
  document.getElementById("repInvestorName").value = r.investorName;
  const repEmailEl = document.getElementById("repEmail");
  if (repEmailEl) repEmailEl.value = r.email || "";
  const repOwnerEl = document.getElementById("repOwnerUid");
  if (repOwnerEl) repOwnerEl.value = r.ownerUid || "";
  ["repInvestorName", "repEmail", "repSector"].forEach(fid => {
    const el = document.getElementById(fid);
    if (el) delete el.dataset.autofilled;
  });
  document.getElementById("repDate").value = r.date || "";
  document.getElementById("repMonth").value = r.month || "";
  document.getElementById("repSector").value = r.sector || "";
  document.getElementById("repAmount").value = r.amount;
  document.getElementById("repStatus").value = r.status;
  document.getElementById("repRevenue").value = r.revenue ?? "";
  document.getElementById("repExpense").value = r.expense ?? "";
  document.getElementById("repSharePercent").value = r.sharePercent ?? "";
  document.getElementById("repMethod").value = r.paymentMethod || "Bank Transfer";
  document.getElementById("repReference").value = r.reference || "";
  document.getElementById("reportModal").hidden = false;
};

window.deleteReportEntry = async id => {
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can delete");
    return;
  }
  const r = state.reportEntries.find(x => x.id === id);
  try {
    await deleteDoc(doc(db, "reportEntries", id));
    const linkedAssetId = id.startsWith("rep_") ? id.slice(4) : id;
    if (state.assets.some(a => a.id === linkedAssetId)) {
      await deleteDoc(doc(db, "assets", linkedAssetId));
    }
    await logActivity("REPORT_DELETE", "reportEntries", id, `Deleted ${r?.reportType} entry for Mobile ${r?.mobileNo}`);
    toast("Report entry deleted");
  } catch (err) {
    toast("Error: " + err.message);
  }
};

document.getElementById("btnReportsToggle").addEventListener("click", () => {
  const btn = document.getElementById("btnReportsToggle");
  const list = document.getElementById("reportsDropdown");
  const open = list.hidden;
  list.hidden = !open;
  btn.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-sub-btn[data-report]").forEach(btn => {
  btn.addEventListener("click", () => openReportType(btn.dataset.report));
});

document.querySelectorAll(".report-tab-btn").forEach(btn => {
  btn.addEventListener("click", () => openReportType(btn.dataset.reportTab));
});

document.getElementById("reportMobileFilter").addEventListener("input", renderReports);
document.getElementById("reportMobileSelect").addEventListener("change", renderReports);
document.getElementById("btnAddReportEntry").addEventListener("click", () => openReportModal(currentReportType));

["repRevenue", "repExpense"].forEach(id => {
  document.getElementById(id).addEventListener("input", () => {
    if (document.getElementById("repType").value !== "pnl") return;
    const rev = Number(document.getElementById("repRevenue").value || 0);
    const exp = Number(document.getElementById("repExpense").value || 0);
    if (rev || exp) {
      document.getElementById("repAmount").value = (rev - exp).toFixed(2);
      document.getElementById("repStatus").value = rev - exp >= 0 ? "Profit" : "Loss";
    }
  });
});

document.getElementById("repMobileNo")?.addEventListener("input", e => {
  if (!document.getElementById("reportEditId").value) {
    autofillReportByMobile(e.target.value);
  }
});

["repInvestorName", "repEmail", "repSector"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", e => {
    delete e.target.dataset.autofilled;
  });
});

document.getElementById("reportForm").addEventListener("submit", async e => {
  e.preventDefault();
  const editId = document.getElementById("reportEditId").value;
  const docId = editId || "rep_" + Date.now();
  const email = (document.getElementById("repEmail")?.value || "").trim().toLowerCase();
  const amount = Number(document.getElementById("repAmount").value);
  const mobileNo = document.getElementById("repMobileNo").value.trim().slice(0, 24);
  const existingRep = editId ? state.reportEntries.find(x => x.id === editId) : null;
  const ownerUid = editId && currentProfile?.role !== "admin"
    ? (existingRep?.ownerUid || currentAuthUser.uid)
    : resolveOwnerUid(document.getElementById("repOwnerUid")?.value || "", mobileNo);
  const payload = {
    id: docId,
    mobileNo,
    reportType: document.getElementById("repType").value,
    investorName: document.getElementById("repInvestorName").value.trim().slice(0, 120),
    email,
    date: document.getElementById("repDate").value,
    month: document.getElementById("repMonth").value.trim().slice(0, 30),
    sector: document.getElementById("repSector").value.trim().slice(0, 120),
    amount,
    status: document.getElementById("repStatus").value,
    revenue: Number(document.getElementById("repRevenue").value || 0),
    expense: Number(document.getElementById("repExpense").value || 0),
    sharePercent: Number(document.getElementById("repSharePercent").value || 0),
    paymentMethod: document.getElementById("repMethod").value,
    reference: document.getElementById("repReference").value.trim().slice(0, 120),
    ownerUid,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  if (payload.reportType === "investment") {
    payload.amountUsd = amount;
  }
  try {
    if (editId) {
      await updateDoc(doc(db, "reportEntries", docId), payload);
      if (docId.startsWith("rep_")) {
        const assetId = docId.slice(4);
        if (state.assets.some(a => a.id === assetId)) {
          await updateDoc(doc(db, "assets", assetId), {
            name: payload.investorName,
            mobileNo: payload.mobileNo,
            custodian: payload.mobileNo,
            email: payload.email,
            ...(payload.sector ? { category: payload.sector, location: payload.sector } : {}),
            ...(payload.reportType === "investment" ? { cost: payload.amount } : {}),
            updatedAt: serverTimestamp(),
            updatedByUid: currentAuthUser.uid,
            updatedByName: currentProfile.displayName
          });
        }
      }
      await logActivity("REPORT_EDIT", "reportEntries", docId, `Updated ${payload.reportType} for PK ${payload.mobileNo}`);
      toast("Report entry updated");
    } else {
      await setDoc(doc(db, "reportEntries", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await logActivity("REPORT_ADD", "reportEntries", docId, `Added ${payload.reportType} for PK ${payload.mobileNo} (${fmtMoney(payload.amount)})`);
      toast("Report entry synced to cloud");
    }
    document.getElementById("reportModal").hidden = true;
    openReportType(payload.reportType);
  } catch (err) {
    toast("Save error: " + err.message);
  }
});

document.getElementById("btnExportReportCsv").addEventListener("click", () => {
  const rowsData = getFilteredReportEntries().filter(r => r.reportType === currentReportType);
  const rows = [["Mobile No (PK)", "Report Type", "Investor Name", "Date", "Month", "Sector", "Revenue", "Expense", "Share %", "Amount", "Method", "Status", "Reference"]];
  rowsData.forEach(r => rows.push([r.mobileNo, r.reportType, r.investorName, r.date, r.month || "", r.sector || "", r.revenue || 0, r.expense || 0, r.sharePercent || 0, r.amount, r.paymentMethod || "", r.status, r.reference || ""]));
  const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: `gold-and-rupa-${currentReportType}-report.csv` }).click();
  URL.revokeObjectURL(url);
  toast("Report CSV downloaded");
});

// INVESTOR ENTRY FORM MODULE
function fmtBdt(n) {
  return "৳" + Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function renderInvestorEntries() {
  syncKnownMobileDatalist();
  const decBanner = document.getElementById("investorDecBanner");
  if (decBanner) {
    const dec = getDecemberBdtStats();
    if (dec.entries.length) {
      decBanner.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
          <div>
            <strong style="color:#92400e;">December Entries Auto Counter (@ 137 BDT = 1 USD):</strong>
            <span style="margin-left:8px;color:#0f172a;">${dec.entries.length} entries &bull; Total BDT: <strong>${fmtBdt(dec.totalBdt)}</strong> &rarr; Auto USD: <strong style="color:#059669;">${fmtUsdPrecise(dec.autoUsd)}</strong></span>
          </div>
          <span class="pill-tag">137 BDT = $1 USD</span>
        </div>
      `;
      decBanner.hidden = false;
    } else {
      decBanner.hidden = true;
    }
  }
  const wrap = document.getElementById("investorTableWrap");
  if (!wrap) return;
  const rows = state.reportEntries.filter(r => r.reportType === "investment");
  if (!rows.length) {
    wrap.innerHTML = `<p style="text-align:center;padding:20px;color:#64748b;">No investor entries recorded yet. Submit the form above to add one.</p>`;
    return;
  }
  const isAdminUser = currentProfile?.role === "admin";
  wrap.innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Mobile No (PK)</th><th>Name</th><th>Investment Sector</th><th>BDT (&#2547;)</th><th>USD ($)</th><th>Email</th><th>Date</th><th>Actions</th></tr></thead>
    <tbody>${rows.map(r => {
      const bdtVal = Number(r.amountBdt || 0);
      const isDec = isDecemberEntry(r);
      const autoUsdHtml = isDec && bdtVal > 0 ? `<div style="font-size:11px;color:#059669;font-weight:700;">@137 = ${fmtUsdPrecise(bdtVal / BDT_TO_USD_RATE)}</div>` : "";
      return `<tr>
      <td><strong>${esc(r.mobileNo)}</strong></td>
      <td>${esc(r.investorName)}</td>
      <td>${esc(r.sector || "—")}</td>
      <td><strong>${fmtBdt(bdtVal)}</strong>${autoUsdHtml}</td>
      <td><strong style="color:#0284c7;">${fmtMoney(r.amountUsd ?? r.amount ?? 0)}</strong></td>
      <td>${esc(r.email || "—")}</td>
      <td>${esc(r.date || "")}</td>
      <td><div class="action-row">
        <button class="mini-btn" onclick="editInvestorEntry('${esc(r.id)}')">Edit</button>
        <button class="mini-btn" onclick="openReportsForMobile('${esc(r.mobileNo)}')">Reports</button>
        <button class="mini-btn" onclick="printInvestorRow('${esc(r.id)}')">Print</button>
        ${isAdminUser ? `<button class="mini-btn" style="color:#b91c1c;" onclick="deleteReportEntry('${esc(r.id)}')">Del</button>` : ""}
      </div></td>
    </tr>`;
    }).join("")}</tbody></table></div>`;
}

function resetInvestorFormEditState() {
  const form = document.getElementById("investorEntryForm");
  if (form) form.reset();
  const editEl = document.getElementById("invEditId");
  if (editEl) editEl.value = "";
  const titleEl = document.getElementById("investorFormTitle");
  if (titleEl) titleEl.textContent = "Investor Entry Form";
  const subBtn = document.getElementById("btnInvestorSubmit");
  if (subBtn) subBtn.textContent = "Submit Investor Entry";
  const cancelBtn = document.getElementById("btnInvestorCancelEdit");
  if (cancelBtn) cancelBtn.hidden = true;
}

window.editInvestorEntry = id => {
  const r = state.reportEntries.find(x => x.id === id);
  if (!r) return;
  document.getElementById("invEditId").value = r.id;
  document.getElementById("invName").value = r.investorName || "";
  const sectorSel = document.getElementById("invSector");
  const secVal = r.sector || "Gold Trading";
  if (sectorSel && secVal && ![...sectorSel.options].some(o => o.value === secVal)) {
    const opt = document.createElement("option");
    opt.value = secVal;
    opt.textContent = secVal;
    sectorSel.appendChild(opt);
  }
  if (sectorSel) sectorSel.value = secVal;
  document.getElementById("invAmountBdt").value = r.amountBdt ?? 0;
  document.getElementById("invAmountUsd").value = r.amountUsd ?? r.amount ?? 0;
  document.getElementById("invMobileNo").value = r.mobileNo || "";
  document.getElementById("invEmail").value = r.email || "";
  const invOwnerEl = document.getElementById("invOwnerUid");
  if (invOwnerEl) invOwnerEl.value = r.ownerUid || "";

  const titleEl = document.getElementById("investorFormTitle");
  if (titleEl) titleEl.textContent = "Edit Investor Entry (PK: " + (r.mobileNo || "") + ")";
  const subBtn = document.getElementById("btnInvestorSubmit");
  if (subBtn) subBtn.textContent = "Update Investor Entry";
  const cancelBtn = document.getElementById("btnInvestorCancelEdit");
  if (cancelBtn) cancelBtn.hidden = false;

  document.getElementById("investorEntryForm")?.scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("invName")?.focus();
};

document.getElementById("btnInvestorCancelEdit")?.addEventListener("click", resetInvestorFormEditState);

window.printInvestorRow = id => {
  const r = state.reportEntries.find(x => x.id === id);
  if (!r) return;
  document.getElementById("detailModalBody").innerHTML = `
    <div style="border:1px solid #bae6fd;border-radius:14px;padding:18px;background:#fff;">
      <span class="pill-tag">GOLD AND RUPA TRADING &bull; INVESTOR RECEIPT</span>
      <h3 style="margin:10px 0 6px;">${esc(r.investorName)}</h3>
      <p style="margin:0;color:#334155;line-height:1.7;">
        <strong>Mobile No (Primary Key):</strong> ${esc(r.mobileNo)}<br/>
        <strong>Email:</strong> ${esc(r.email || "—")}<br/>
        <strong>Investment Sector:</strong> ${esc(r.sector || "—")}<br/>
        <strong>Invested Amount (BDT):</strong> ${fmtBdt(r.amountBdt || 0)}<br/>
        <strong>Invested Amount (USD):</strong> ${fmtMoney(r.amountUsd ?? r.amount ?? 0)}<br/>
        <strong>Date:</strong> ${esc(r.date || "")} &bull; <strong>Status:</strong> ${esc(r.status)}
      </p>
    </div>
    <div class="modal-actions">
      <button class="btn-pill btn-pill-primary" onclick="window.print()">Print Receipt</button>
    </div>
  `;
  document.getElementById("detailModal").hidden = false;
};

document.getElementById("invAmountBdt")?.addEventListener("input", e => {
  const bdt = Number(e.target.value || 0);
  const usdEl = document.getElementById("invAmountUsd");
  if (usdEl && e.target.value !== "") {
    usdEl.value = (bdt / BDT_TO_USD_RATE).toFixed(2);
  }
});

document.getElementById("investorEntryForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const editId = document.getElementById("invEditId")?.value || "";
  const docId = editId || "inv_" + Date.now();
  const existing = editId ? state.reportEntries.find(x => x.id === editId) : null;
  const amountBdt = Number(document.getElementById("invAmountBdt").value || 0);
  const rawUsd = Number(document.getElementById("invAmountUsd").value || 0);
  const amountUsd = rawUsd > 0 ? rawUsd : (amountBdt > 0 ? Number((amountBdt / BDT_TO_USD_RATE).toFixed(2)) : 0);
  const mobileNo = document.getElementById("invMobileNo").value.trim().slice(0, 24);
  const investorName = document.getElementById("invName").value.trim().slice(0, 120);
  const sector = document.getElementById("invSector").value;
  const email = document.getElementById("invEmail").value.trim().toLowerCase();
  const ownerUid = editId && currentProfile?.role !== "admin"
    ? (existing?.ownerUid || currentAuthUser.uid)
    : resolveOwnerUid(document.getElementById("invOwnerUid")?.value || "", mobileNo);
  const payload = {
    id: docId,
    mobileNo,
    reportType: "investment",
    investorName,
    sector,
    amount: amountUsd,
    amountBdt,
    amountUsd,
    email,
    ownerUid,
    date: existing?.date || new Date().toISOString().slice(0, 10),
    status: existing?.status || "Active",
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    if (editId) {
      await updateDoc(doc(db, "reportEntries", docId), payload);
      if (docId.startsWith("rep_")) {
        const assetId = docId.slice(4);
        if (state.assets.some(a => a.id === assetId)) {
          await updateDoc(doc(db, "assets", assetId), {
            name: investorName,
            category: sector,
            location: sector,
            mobileNo,
            custodian: mobileNo,
            email,
            amountBdt,
            cost: amountUsd,
            notes: email ? `BDT ${amountBdt} | Email: ${email}` : `BDT ${amountBdt}`,
            updatedAt: serverTimestamp(),
            updatedByUid: currentAuthUser.uid,
            updatedByName: currentProfile.displayName
          });
        }
      } else if (state.assets.some(a => a.id === docId)) {
        await updateDoc(doc(db, "assets", docId), {
          name: investorName,
          category: sector,
          location: sector,
          mobileNo,
          custodian: mobileNo,
          email,
          amountBdt,
          cost: amountUsd,
          notes: email ? `BDT ${amountBdt} | Email: ${email}` : `BDT ${amountBdt}`,
          updatedAt: serverTimestamp(),
          updatedByUid: currentAuthUser.uid,
          updatedByName: currentProfile.displayName
        });
      }
      await logActivity("INVESTOR_EDIT", "reportEntries", docId, `Updated investor ${investorName} (${mobileNo}) — ${sector}: BDT ${amountBdt} / USD ${amountUsd}`);
      resetInvestorFormEditState();
      toast("Investor entry updated in cloud");
    } else {
      await setDoc(doc(db, "reportEntries", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await setDoc(doc(db, "assets", docId), {
        id: docId,
        tag: "INV-" + String(docId).slice(-4).toUpperCase(),
        name: investorName,
        category: sector,
        status: "Active",
        cost: amountUsd,
        amountBdt,
        mobileNo,
        email,
        date: payload.date,
        life: 5,
        location: sector,
        custodian: mobileNo,
        ownerUid,
        notes: email ? `BDT ${amountBdt} | Email: ${email}` : `BDT ${amountBdt}`,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName,
        updatedByUid: currentAuthUser.uid,
        updatedByName: currentProfile.displayName
      });
      await logActivity("INVESTOR_ADD", "reportEntries", docId, `Investor ${investorName} (${mobileNo}) — ${sector}: BDT ${amountBdt} / USD ${amountUsd}`);
      resetInvestorFormEditState();
      toast("Investor entry saved to cloud");
    }
  } catch (err) {
    toast("Save error: " + err.message);
  }
});

document.getElementById("btnInvestorDownload")?.addEventListener("click", () => {
  const rowsData = state.reportEntries.filter(r => r.reportType === "investment");
  const rows = [["Mobile No (PK)", "Investor Name", "Investment Sector", "Amount BDT", "Amount USD", "Email", "Date", "Status"]];
  rowsData.forEach(r => rows.push([r.mobileNo, r.investorName, r.sector || "", r.amountBdt || 0, r.amountUsd ?? r.amount ?? 0, r.email || "", r.date || "", r.status]));
  const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-investor-entries.csv" }).click();
  URL.revokeObjectURL(url);
  toast("Investor CSV downloaded");
});

document.getElementById("btnInvestorPrint")?.addEventListener("click", () => {
  window.print();
});

document.getElementById("navAdminInvestorListBtn")?.addEventListener("click", e => {
  if (currentProfile?.role !== "admin") {
    e.preventDefault();
    toast("Admin access required");
    return;
  }
  if (!adminPanelUnlocked) {
    e.preventDefault();
    pendingAdminAction = "openInvestorSheet";
    document.getElementById("adminLockError").hidden = true;
    document.getElementById("adminLockForm").reset();
    document.getElementById("adminLockModal").hidden = false;
    closeDrawer();
    setTimeout(() => document.getElementById("adminLockPassword").focus(), 50);
  }
});

document.getElementById("adminLockForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const errEl = document.getElementById("adminLockError");
  errEl.hidden = true;
  const pwd = document.getElementById("adminLockPassword").value;
  const ok = await verifyAdminLockPassword(pwd);
  if (!ok) {
    errEl.textContent = "Incorrect Admin password.";
    errEl.hidden = false;
    return;
  }
  adminPanelUnlocked = true;
  updateAdminLockUI();
  document.getElementById("adminLockModal").hidden = true;
  document.getElementById("adminLockForm").reset();
  const nextAct = pendingAdminAction;
  pendingAdminAction = null;
  switchView("admin");
  if (nextAct === "openInvestorSheet") {
    window.open(INVESTOR_LIST_SHEET_URL, "_blank", "noopener,noreferrer");
  }
  toast("Admin Panel unlocked");
});

document.getElementById("btnLockAdminPanel")?.addEventListener("click", () => {
  adminPanelUnlocked = false;
  updateAdminLockUI();
  switchView("dashboard");
  toast("Admin Panel locked");
});

document.getElementById("btnClearActivityLogs")?.addEventListener("click", async () => {
  if (currentProfile?.role !== "admin" || !adminPanelUnlocked) return;
  const selectedUid = document.getElementById("filterReportUser")?.value || "all";
  const targets = state.activityLogs.filter(l => (selectedUid === "all" || l.actorUid === selectedUid) && l.id);
  if (!targets.length) return toast("No logs to delete");
  try {
    for (let i = 0; i < targets.length; i += 400) {
      const batch = writeBatch(db);
      targets.slice(i, i + 400).forEach(l => batch.delete(doc(db, "activityLogs", l.id)));
      await batch.commit();
    }
    const deletedIds = new Set(targets.map(t => t.id));
    state.activityLogs = state.activityLogs.filter(l => !deletedIds.has(l.id));
    renderAdminPanel();
    toast(`Deleted ${targets.length} activity log(s)`);
  } catch (err) {
    toast("Delete failed: " + err.message);
  }
});

// EXECUTIVE OVERVIEW ADMIN FORM EVENT HANDLERS
document.getElementById("execMonthFilter")?.addEventListener("change", renderDashboard);

document.getElementById("btnToggleExecAdminForm")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const card = document.getElementById("execAdminFormCard");
  const open = card.hidden;
  card.hidden = !open;
  if (open && !document.getElementById("execMonthKey").value) {
    resetExecForm();
  }
  renderExecAdminHistory();
});

document.getElementById("btnExecNewMonth")?.addEventListener("click", () => resetExecForm());

document.getElementById("execMonthKey")?.addEventListener("change", e => {
  const mk = e.target.value;
  if (mk) document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
});

document.getElementById("execInvBdt")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdt = Number(document.getElementById("execInvBdt")?.value || 0);
  if (document.getElementById("execInvBdt").value !== "") {
    document.getElementById("execInvUsd").value = (bdt / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

document.getElementById("execRate")?.addEventListener("input", () => {
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const bdtEl = document.getElementById("execInvBdt");
  if (bdtEl && bdtEl.value !== "") {
    document.getElementById("execInvUsd").value = (Number(bdtEl.value || 0) / rate).toFixed(2);
  }
  updateExecFormUsdHints();
});

["execInvUsd", "execProfitBdt", "execRiskFundBdt"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateExecFormUsdHints);
});

document.getElementById("btnExecAutofill")?.addEventListener("click", () => {
  if (currentProfile?.role !== "admin") return;
  const mk = document.getElementById("execMonthKey").value || new Date().toISOString().slice(0, 7);
  const rate = Math.max(0.01, Number(document.getElementById("execRate")?.value || BDT_TO_USD_RATE));
  const unified = getUnifiedAssets();
  const invBdt = unified.reduce((s, a) => s + Number(a.amountBdt || 0), 0);
  const invUsd = unified.reduce((s, a) => s + getRowEffectiveUsd(a), 0);
  document.getElementById("execMonthKey").value = mk;
  if (!document.getElementById("execMonthName").value.trim()) {
    document.getElementById("execMonthName").value = formatMonthNameFromKey(mk);
  }
  document.getElementById("execInvBdt").value = invBdt.toFixed(2);
  document.getElementById("execInvUsd").value = (invUsd > 0 ? invUsd : invBdt / rate).toFixed(2);
  updateExecFormUsdHints();
  toast("Pulled Asset Registry investment totals into Executive Overview form");
});

document.getElementById("execOverviewForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  if (currentProfile?.role !== "admin") {
    toast("Only Admin can update Executive Overview");
    return;
  }
  const monthKey = document.getElementById("execMonthKey").value.trim().slice(0, 20);
  const docId = document.getElementById("execEditId").value || monthKey || ("exec_" + Date.now());
  const monthName = (document.getElementById("execMonthName").value.trim() || formatMonthNameFromKey(monthKey) || monthKey).slice(0, 60);
  const rateUsdToBdt = Math.max(0.01, Number(document.getElementById("execRate").value || BDT_TO_USD_RATE));
  const totalInvestmentBdt = Number(document.getElementById("execInvBdt").value || 0);
  const rawInvUsd = Number(document.getElementById("execInvUsd").value || 0);
  const totalInvestmentUsd = rawInvUsd > 0 ? rawInvUsd : Number((totalInvestmentBdt / rateUsdToBdt).toFixed(2));
  const actualProfitBdt = Number(document.getElementById("execProfitBdt").value || 0);
  const actualProfitUsd = Number((actualProfitBdt / rateUsdToBdt).toFixed(2));
  const totalRiskFundBdt = Number(document.getElementById("execRiskFundBdt").value || 0);
  const totalRiskFundUsd = Number((totalRiskFundBdt / rateUsdToBdt).toFixed(2));
  const notes = document.getElementById("execNotes").value.trim().slice(0, 500);

  const payload = {
    id: docId,
    monthKey,
    monthName,
    totalInvestmentBdt,
    totalInvestmentUsd,
    rateUsdToBdt,
    actualProfitBdt,
    actualProfitUsd,
    totalRiskFundBdt,
    totalRiskFundUsd,
    notes,
    updatedAt: serverTimestamp(),
    updatedByUid: currentAuthUser.uid,
    updatedByName: currentProfile.displayName
  };
  try {
    const exists = state.executiveOverview.some(x => x.id === docId);
    if (exists) {
      await updateDoc(doc(db, "executiveOverview", docId), payload);
      await logActivity("EXEC_OVERVIEW_EDIT", "executiveOverview", docId, `Updated ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview updated for all users");
    } else {
      await setDoc(doc(db, "executiveOverview", docId), {
        ...payload,
        createdAt: serverTimestamp(),
        createdByUid: currentAuthUser.uid,
        createdByName: currentProfile.displayName
      });
      await logActivity("EXEC_OVERVIEW_ADD", "executiveOverview", docId, `Published ${monthName}: Inv BDT ${totalInvestmentBdt} / USD ${totalInvestmentUsd}, Profit BDT ${actualProfitBdt}, Risk Fund BDT ${totalRiskFundBdt}`);
      toast("Executive Overview published to all users");
    }
    resetExecForm();
    selectExecMonth(docId);
  } catch (err) {
    toast("Executive save error: " + err.message);
  }
});

applyLanguage();
