const STORAGE_KEY = "gold_and_rupa_trading_software_v2";
const LANG_KEY = "gold_and_rupa_lang_v1";

const I18N = {
  en: {
    brandEyebrow: "TRADING ENTERPRISE",
    brandSub: "Asset Command Suite",
    btnRegister: "Register New Asset",
    btnNewShort: "New Asset",
    grpWorkspace: "WORKSPACE",
    grpActions: "QUICK ACTIONS",
    navOverview: "Executive Overview",
    navRegistry: "Asset Registry",
    navMaint: "Maintenance & Care",
    navValuation: "Valuation & Analytics",
    actTicket: "Log Service Ticket",
    actCsv: "Export CSV Report",
    actBackup: "Backup / Restore",
    vaultSynced: "Trading Vault Synced",
    heroBadge: "GOLD AND RUPA TRADING • PORTFOLIO COMMAND",
    heroTitle: "Precision Asset Control Across Trading Floors, Vaults & Fleet",
    heroDesc: "Track bullion security systems, XRF assay analyzers, trading terminals, and armored dispatch vehicles inside an off-white & sky-blue workspace built for all devices.",
    heroBtnBrowse: "Browse All Assets",
    heroBtnVal: "Depreciation Engine",
    chartValTitle: "Portfolio Value Trajectory",
    chartValSub: "Acquisition basis vs. depreciated carrying value",
    chartDonutTitle: "Category Allocation",
    chartDonutSub: "Capital share across trading operations",
    recentTitle: "Recently Registered Assets",
    recentSub: "Latest asset movements in GOLD AND RUPA TRADING",
    maintQueueTitle: "Priority Service Queue",
    maintQueueSub: "Calibration, vault checks & fleet maintenance"
  },
  bn: {
    brandEyebrow: "ট্রেডিং এন্টারপ্রাইজ",
    brandSub: "সম্পদ ব্যবস্থাপনা সফটওয়্যার",
    btnRegister: "নতুন সম্পদ যোগ",
    btnNewShort: "নতুন সম্পদ",
    grpWorkspace: "ওয়ার্কস্পেস",
    grpActions: "দ্রুত অ্যাকশন",
    navOverview: "প্রধান ড্যাশবোর্ড",
    navRegistry: "সম্পদ তালিকা",
    navMaint: "মেইনটেন্যান্স ও সার্ভিস",
    navValuation: "মূল্যায়ন ও অবচয়",
    actTicket: "সার্ভিস টিকেট খুলুন",
    actCsv: "CSV রিপোর্ট ডাউনলোড",
    actBackup: "ব্যাকআপ / রিস্টোর",
    vaultSynced: "ট্রেডিং ভল্ট সিঙ্কড",
    heroBadge: "GOLD AND RUPA TRADING • অ্যাসেট কমান্ড",
    heroTitle: "ট্রেডিং ফ্লোর, ভল্ট ও ফ্লিটের সকল সম্পদের স্মার্ট নিয়ন্ত্রণ",
    heroDesc: "বুলিয়ন সিকিউরিটি সিস্টেম, XRF অ্যাসেই মেশিন, ট্রেডিং টার্মিনাল ও ডেলিভারি ভ্যানের হিসাব রাখুন অফ-হোয়াইট এবং স্কাই-ব্লু প্রো ইন্টারফেসে—যেকোনো ডিভাইস থেকে।",
    heroBtnBrowse: "সব সম্পদ দেখুন",
    heroBtnVal: "অবচয় ক্যালকুলেটর",
    chartValTitle: "পোর্টফোলিও মূল্য গ্রাফ",
    chartValSub: "ক্রয়মূল্য বনাম বর্তমান বই মূল্য",
    chartDonutTitle: "ক্যাটাগরি অনুযায়ী বণ্টন",
    chartDonutSub: "বিভিন্ন খাতে বিনিয়োগের অনুপাত",
    recentTitle: "সাম্প্রতিক যুক্ত সম্পদ",
    recentSub: "GOLD AND RUPA TRADING-এর সর্বশেষ তথ্য",
    maintQueueTitle: "অগ্রাধিকার সার্ভিস তালিকা",
    maintQueueSub: "ক্যালিব্রেশন, ভল্ট ও ফ্লিট মেইনটেন্যান্স"
  }
};

const DEFAULT_DATA = {
  assets: [
    { id: "a1", tag: "GRT-AST-1001", name: "XRF Precious Metal Analyzer", category: "Warehouse & Weighing", status: "Active", cost: 24500, date: "2024-04-12", life: 8, location: "Assay Lab - Vault Wing", custodian: "Rupa Rahman", notes: "Gold & Silver purity spectrometer" },
    { id: "a2", tag: "GRT-AST-1002", name: "Biometric High-Security Vault Door", category: "Vault & Security Systems", status: "Active", cost: 38000, date: "2024-01-20", life: 15, location: "Main Bullion Vault", custodian: "Tariq Hasan", notes: "Dual-key + biometric vault access" },
    { id: "a3", tag: "GRT-AST-1003", name: "Multi-Screen Trading Desk Terminals (x8)", category: "Trading IT & Terminals", status: "Active", cost: 18600, date: "2025-02-05", life: 4, location: "Headquarters Trading Floor", custodian: "Nadia Karim", notes: "Live bullion ticker workstations" },
    { id: "a4", tag: "GRT-AST-1004", name: "Armored Dispatch Van #02", category: "Logistics & Fleet", status: "In Maintenance", cost: 46000, date: "2023-07-18", life: 7, location: "Secure Fleet Bay", custodian: "Kamal Uddin", notes: "GPS-tracked bullion transport" },
    { id: "a5", tag: "GRT-AST-1005", name: "Tempered Glass Display Counters (x10)", category: "Showroom & Fixtures", status: "Active", cost: 11200, date: "2024-09-10", life: 8, location: "Flagship Showroom", custodian: "Rupa Rahman", notes: "LED-lit reinforced showroom cases" },
    { id: "a6", tag: "GRT-AST-1006", name: "Precision Micro-Carat Balance Scale", category: "Warehouse & Weighing", status: "Reserved", cost: 5400, date: "2025-01-14", life: 6, location: "Branch Counter B", custodian: "Sadia Afrin", notes: "0.001g certified carat weighing" }
  ],
  maintenance: [
    { id: "m1", assetId: "a4", type: "Hardware Repair", status: "In Progress", date: "2026-12-06", cost: 780, notes: "Armored door latch & suspension check" },
    { id: "m2", assetId: "a1", type: "Calibration & Assay Check", status: "Scheduled", date: "2026-12-14", cost: 450, notes: "Annual XRF purity calibration certificate" },
    { id: "m3", assetId: "a2", type: "Security Audit", status: "Completed", date: "2026-11-22", cost: 320, notes: "Biometric firmware & lock relay check" }
  ]
};

let state = loadState();
let currentLang = localStorage.getItem(LANG_KEY) || "en";
let currentView = "dashboard";
let chartRange = "6m";
let inventoryMode = window.innerWidth < 680 ? "cards" : "table";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_DATA);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function fmtMoney(n) {
  return "$" + Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 0 });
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
  const years = Math.max(0, (Date.now() - new Date(asset.date).getTime()) / (365.25 * 86400000) + extraYears);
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
  setTimeout(() => el.remove(), 2800);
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
    valuation: dict.navValuation
  };
  document.getElementById("pageHeading").textContent = viewTitles[currentView] || dict.navOverview;
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".view-section").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  applyLanguage();
  closeDrawer();
  renderAll();
}

function renderAll() {
  document.getElementById("navCountAssets").textContent = state.assets.length;
  document.getElementById("navCountMaint").textContent = state.maintenance.filter(m => m.status !== "Completed").length;
  renderDashboard();
  renderInventory();
  renderMaintenance();
  renderValuation();
}

function renderDashboard() {
  const totalCost = state.assets.reduce((s, a) => s + Number(a.cost), 0);
  const totalBook = state.assets.reduce((s, a) => s + calcBookValue(a), 0);
  const activeCount = state.assets.filter(a => a.status === "Active").length;
  const openTickets = state.maintenance.filter(m => m.status !== "Completed").length;

  document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Total Acquisition</span><span class="pill-tag">Cost</span></div>
      <div class="kpi-value">${fmtMoney(totalCost)}</div>
      <div class="kpi-foot">${state.assets.length} registered trading assets</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Net Book Value</span><span class="pill-tag">Book</span></div>
      <div class="kpi-value" style="color:#0284c7;">${fmtMoney(totalBook)}</div>
      <div class="kpi-foot">${Math.round((totalBook / Math.max(1, totalCost)) * 100)}% value retained</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Active Deployment</span><span class="pill-tag">Live</span></div>
      <div class="kpi-value" style="color:#059669;">${activeCount}</div>
      <div class="kpi-foot">${Math.round((activeCount / Math.max(1, state.assets.length)) * 100)}% operational readiness</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-label">Service Queue</span><span class="pill-tag">Care</span></div>
      <div class="kpi-value" style="color:#d97706;">${openTickets}</div>
      <div class="kpi-foot">Open maintenance work orders</div>
    </div>
  `;

  // Interactive SVG Portfolio Valuation Trajectory
  const factorsByRange = {
    "6m": { labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], mult: [0.80, 0.84, 0.88, 0.92, 0.96, 1.0] },
    "1y": { labels: ["Q1", "Q2", "Q3", "Q4", "Now", "Proj"], mult: [0.65, 0.74, 0.83, 0.92, 1.0, 1.04] },
    "5y": { labels: ["Y1", "Y2", "Y3", "Y4", "Y5", "Y6"], mult: [0.35, 0.52, 0.68, 0.84, 1.0, 1.08] }
  }[chartRange];

  const bookRatio = totalBook / Math.max(1, totalCost);
  const pts = factorsByRange.mult.map((m, i) => {
    const x = 42 + i * 74;
    const costVal = Math.round(totalCost * m);
    const bookVal = Math.round(costVal * Math.max(0.45, bookRatio - i * 0.018));
    return {
      label: factorsByRange.labels[i],
      x,
      costVal,
      bookVal,
      yCost: 146 - (m / 1.12) * 105,
      yBook: 146 - ((m * Math.max(0.45, bookRatio - i * 0.018)) / 1.12) * 105
    };
  });

  const lineCost = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.yCost.toFixed(1)}`).join(" ");
  const lineBook = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.yBook.toFixed(1)}`).join(" ");

  document.getElementById("valuationChartWrap").innerHTML = `
    <svg viewBox="0 0 450 185" width="100%" height="190" aria-label="Portfolio valuation chart">
      <defs>
        <linearGradient id="areaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <path d="M26 146H430M26 96H430M26 46H430" stroke="#e2e8f0" stroke-dasharray="4 4"/>
      <path d="${lineCost} L${pts[pts.length - 1].x} 146 L${pts[0].x} 146 Z" fill="url(#areaSky)"/>
      <path d="${lineCost}" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      <path d="${lineBook}" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="6 4" stroke-linecap="round"/>
      ${pts.map(p => `
        <g class="chart-pt" data-tip="${p.label}: Cost ${fmtMoney(p.costVal)} | Book ${fmtMoney(p.bookVal)}">
          <circle cx="${p.x}" cy="${p.yCost}" r="5" fill="#faf9f6" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="${p.x}" cy="${p.yBook}" r="4" fill="#faf9f6" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="${p.x}" y="170" text-anchor="middle" font-size="11" fill="#64748b" font-weight="600">${p.label}</text>
        </g>`).join("")}
    </svg>
    <div id="valTooltip" class="chart-tooltip"></div>
  `;

  document.querySelectorAll("#valuationChartWrap .chart-pt").forEach(pt => {
    pt.addEventListener("mouseenter", e => {
      const tip = document.getElementById("valTooltip");
      tip.textContent = pt.dataset.tip;
      tip.style.opacity = "1";
      tip.style.left = "16px";
      tip.style.top = "8px";
    });
    pt.addEventListener("mouseleave", () => {
      const tip = document.getElementById("valTooltip");
      if (tip) tip.style.opacity = "0";
    });
  });

  // Category Donut Chart
  const palette = ["#0284c7", "#f59e0b", "#059669", "#38bdf8", "#6366f1", "#ec4899"];
  const byCat = {};
  state.assets.forEach(a => byCat[a.category] = (byCat[a.category] || 0) + Number(a.cost));
  const entries = Object.entries(byCat);
  const sum = entries.reduce((s, [, v]) => s + v, 0) || 1;
  let offset = 0;
  const r = 54, c = 2 * Math.PI * r;
  const rings = entries.map(([, val], idx) => {
    const dash = (val / sum) * c;
    const el = `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${palette[idx % palette.length]}" stroke-width="20" stroke-dasharray="${dash} ${c}" stroke-dashoffset="${-offset}" transform="rotate(-90 75 75)"/>`;
    offset += dash;
    return el;
  }).join("");

  document.getElementById("categoryDonutWrap").innerHTML = `
    <svg viewBox="0 0 150 150" width="155" height="155" aria-label="Category allocation donut">
      ${rings}
      <text x="75" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">${state.assets.length}</text>
      <text x="75" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">ASSETS</text>
    </svg>
    <div class="legend-list">
      ${entries.map(([cat, val], idx) => `
        <div class="legend-row">
          <span style="display:flex;align-items:center;gap:8px;"><span class="legend-swatch" style="background:${palette[idx % palette.length]}"></span>${esc(cat)}</span>
          <strong>${Math.round((val / sum) * 100)}%</strong>
        </div>`).join("")}
    </div>
  `;

  document.getElementById("recentAssetsList").innerHTML = state.assets.slice(0, 4).map(a => `
    <div class="compact-item">
      <div><strong>${esc(a.name)}</strong><div style="font-size:12px;color:#64748b;">${esc(a.tag)} &bull; ${esc(a.location)}</div></div>
      <strong>${fmtMoney(a.cost)}</strong>
    </div>`).join("") || "<p>No assets registered yet.</p>";

  document.getElementById("priorityMaintList").innerHTML = state.maintenance.slice(0, 4).map(m => {
    const asset = state.assets.find(a => a.id === m.assetId);
    return `<div class="compact-item">
      <div><strong>${esc(asset ? asset.name : "Unknown Asset")}</strong><div style="font-size:12px;color:#64748b;">${esc(m.type)} &bull; ${esc(m.date)}</div></div>
      <span class="status-chip ${m.status === "Completed" ? "st-active" : "st-maint"}">${esc(m.status)}</span>
    </div>`;
  }).join("") || "<p>No pending maintenance.</p>";
}

function getFilteredAssets() {
  const q = document.getElementById("globalSearch").value.trim().toLowerCase();
  const cat = document.getElementById("filterCategory").value;
  const st = document.getElementById("filterStatus").value;
  const sort = document.getElementById("sortAssets").value;

  const list = state.assets.filter(a =>
    (cat === "all" || a.category === cat) &&
    (st === "all" || a.status === st) &&
    (!q || [a.name, a.tag, a.custodian, a.location, a.category].some(v => (v || "").toLowerCase().includes(q)))
  );

  if (sort === "value-desc") list.sort((a, b) => Number(b.cost) - Number(a.cost));
  else if (sort === "value-asc") list.sort((a, b) => Number(a.cost) - Number(b.cost));
  else if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderInventory() {
  document.getElementById("btnModeTable").classList.toggle("active", inventoryMode === "table");
  document.getElementById("btnModeCards").classList.toggle("active", inventoryMode === "cards");

  const list = getFilteredAssets();
  const wrap = document.getElementById("inventoryContainer");
  if (!list.length) {
    wrap.innerHTML = `<p style="text-align:center;padding:24px;color:#64748b;">No assets match your current filters.</p>`;
    return;
  }

  if (inventoryMode === "cards") {
    wrap.innerHTML = `<div class="cards-grid">${list.map(a => `
      <div class="asset-tile">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <small style="font-weight:800;color:#0284c7;">${esc(a.tag)}</small>
          <span class="status-chip ${statusClass(a.status)}">${esc(a.status)}</span>
        </div>
        <strong>${esc(a.name)}</strong>
        <div style="font-size:12.5px;color:#64748b;">${esc(a.category)} &bull; ${esc(a.location)}<br/>Custodian: ${esc(a.custodian)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
          <strong>${fmtMoney(a.cost)}</strong>
          <div class="action-row">
            <button class="mini-btn" onclick="openDetail('${a.id}')">Tag</button>
            <button class="mini-btn" onclick="openEdit('${a.id}')">Edit</button>
            <button class="mini-btn" onclick="deleteAsset('${a.id}')">Del</button>
          </div>
        </div>
      </div>`).join("")}</div>`;
  } else {
    wrap.innerHTML = `<div class="table-scroll"><table>
      <thead><tr><th>Tag</th><th>Asset</th><th>Category</th><th>Status</th><th>Location</th><th>Custodian</th><th>Cost</th><th>Actions</th></tr></thead>
      <tbody>${list.map(a => `<tr>
        <td><strong>${esc(a.tag)}</strong></td>
        <td>${esc(a.name)}</td>
        <td>${esc(a.category)}</td>
        <td><span class="status-chip ${statusClass(a.status)}">${esc(a.status)}</span></td>
        <td>${esc(a.location)}</td>
        <td>${esc(a.custodian)}</td>
        <td><strong>${fmtMoney(a.cost)}</strong></td>
        <td><div class="action-row">
          <button class="mini-btn" onclick="openDetail('${a.id}')">Tag</button>
          <button class="mini-btn" onclick="openEdit('${a.id}')">Edit</button>
          <button class="mini-btn" onclick="deleteAsset('${a.id}')">Del</button>
        </div></td>
      </tr>`).join("")}</tbody></table></div>`;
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
        <td><button class="mini-btn" onclick="toggleMaintDone('${m.id}')">${m.status === "Completed" ? "Reopen" : "Complete"}</button></td>
      </tr>`;
    }).join("")}</tbody></table></div>`;
}

function renderValuation() {
  const method = document.getElementById("depMethod").value;
  document.getElementById("depMethodBadge").textContent = method === "straight" ? "Straight-Line" : "Double-Declining";

  // 5-Year Forecast Bar SVG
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

  // Location Capital Distribution Bars
  const byLoc = {};
  state.assets.forEach(a => byLoc[a.location] = (byLoc[a.location] || 0) + Number(a.cost));
  const locEntries = Object.entries(byLoc).sort((a, b) => b[1] - a[1]);
  const topLoc = Math.max(1, ...locEntries.map(([, v]) => v));
  document.getElementById("locationBarsWrap").innerHTML = locEntries.map(([loc, val]) => `
    <div>
      <div class="bar-item-top"><span>${esc(loc)}</span><span>${fmtMoney(val)}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round((val / topLoc) * 100)}%"></div></div>
    </div>
  `).join("");

  document.getElementById("depTableWrap").innerHTML = `<div class="table-scroll"><table>
    <thead><tr><th>Tag</th><th>Asset</th><th>Original Cost</th><th>Life</th><th>Book Value</th><th>Depreciated</th></tr></thead>
    <tbody>${state.assets.map(a => {
      const book = calcBookValue(a, method);
      return `<tr>
        <td><strong>${esc(a.tag)}</strong></td><td>${esc(a.name)}</td>
        <td>${fmtMoney(a.cost)}</td><td>${a.life} yrs</td>
        <td><strong style="color:#0284c7;">${fmtMoney(book)}</strong></td>
        <td>${fmtMoney(a.cost - book)}</td>
      </tr>`;
    }).join("")}</tbody></table></div>`;
}

window.openDetail = id => {
  const a = state.assets.find(x => x.id === id);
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

window.openEdit = id => {
  const a = state.assets.find(x => x.id === id);
  if (!a) return;
  document.getElementById("assetModalTitle").textContent = "Edit Asset";
  document.getElementById("assetEditId").value = a.id;
  document.getElementById("assetName").value = a.name;
  document.getElementById("assetTag").value = a.tag;
  document.getElementById("assetCategory").value = a.category;
  document.getElementById("assetStatus").value = a.status;
  document.getElementById("assetCost").value = a.cost;
  document.getElementById("assetDate").value = a.date;
  document.getElementById("assetLife").value = a.life;
  document.getElementById("assetLocation").value = a.location;
  document.getElementById("assetCustodian").value = a.custodian;
  document.getElementById("assetNotes").value = a.notes || "";
  document.getElementById("assetModal").hidden = false;
};

window.deleteAsset = id => {
  state.assets = state.assets.filter(a => a.id !== id);
  saveState(); renderAll(); toast("Asset removed");
};

window.toggleMaintDone = id => {
  const m = state.maintenance.find(x => x.id === id);
  if (m) m.status = m.status === "Completed" ? "Scheduled" : "Completed";
  saveState(); renderAll(); toast("Service ticket updated");
};

function openAddAsset() {
  document.getElementById("assetModalTitle").textContent = "Register New Asset";
  document.getElementById("assetForm").reset();
  document.getElementById("assetEditId").value = "";
  document.getElementById("assetTag").value = "GRT-AST-" + (1001 + state.assets.length);
  document.getElementById("assetDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("assetModal").hidden = false;
}

function openMaintModal() {
  document.getElementById("maintAssetSelect").innerHTML = state.assets.map(a => `<option value="${a.id}">${esc(a.tag)} — ${esc(a.name)}</option>`).join("");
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

document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchView(b.dataset.view)));
document.querySelectorAll("[data-jump]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.jump)));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.close).hidden = true));
document.querySelectorAll(".seg-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".seg-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  chartRange = b.dataset.range;
  renderDashboard();
}));

document.getElementById("btnAddAsset").addEventListener("click", openAddAsset);
document.getElementById("btnQuickAddTop").addEventListener("click", openAddAsset);
document.getElementById("btnLogMaintLeft").addEventListener("click", openMaintModal);
document.getElementById("btnAddMaint").addEventListener("click", openMaintModal);
document.getElementById("btnBackupJson").addEventListener("click", () => document.getElementById("backupModal").hidden = false);
document.getElementById("openSidebarBtn").addEventListener("click", openDrawer);
document.getElementById("closeSidebarBtn").addEventListener("click", closeDrawer);
document.getElementById("sidebarBackdrop").addEventListener("click", closeDrawer);

document.getElementById("btnLangToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "bn" : "en";
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguage();
  toast(currentLang === "bn" ? "বাংলা ভাষা চালু হয়েছে" : "Switched to English");
});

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

document.getElementById("assetForm").addEventListener("submit", e => {
  e.preventDefault();
  const editId = document.getElementById("assetEditId").value;
  const item = {
    id: editId || "a" + Date.now(),
    name: document.getElementById("assetName").value.trim(),
    tag: document.getElementById("assetTag").value.trim(),
    category: document.getElementById("assetCategory").value,
    status: document.getElementById("assetStatus").value,
    cost: Number(document.getElementById("assetCost").value),
    date: document.getElementById("assetDate").value,
    life: Number(document.getElementById("assetLife").value),
    location: document.getElementById("assetLocation").value.trim(),
    custodian: document.getElementById("assetCustodian").value.trim(),
    notes: document.getElementById("assetNotes").value.trim()
  };
  if (editId) state.assets = state.assets.map(a => a.id === editId ? item : a);
  else state.assets.unshift(item);
  saveState();
  document.getElementById("assetModal").hidden = true;
  renderAll();
  toast(editId ? "Asset updated" : "Asset registered");
});

document.getElementById("maintForm").addEventListener("submit", e => {
  e.preventDefault();
  state.maintenance.unshift({
    id: "m" + Date.now(),
    assetId: document.getElementById("maintAssetSelect").value,
    type: document.getElementById("maintType").value,
    status: document.getElementById("maintStatus").value,
    date: document.getElementById("maintDate").value,
    cost: Number(document.getElementById("maintCost").value),
    notes: document.getElementById("maintNotes").value.trim()
  });
  saveState();
  document.getElementById("maintModal").hidden = true;
  renderAll();
  toast("Service ticket created");
});

document.getElementById("btnExportCsv").addEventListener("click", () => {
  const rows = [["Tag", "Name", "Category", "Status", "Cost", "Date", "Location", "Custodian", "Notes"]];
  state.assets.forEach(a => rows.push([a.tag, a.name, a.category, a.status, a.cost, a.date, a.location, a.custodian, a.notes || ""]));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-trading-assets.csv" });
  a.click(); URL.revokeObjectURL(url);
  toast("CSV report downloaded");
});

document.getElementById("btnDownloadJson").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: "gold-and-rupa-trading-backup.json" });
  a.click(); URL.revokeObjectURL(url);
  toast("JSON backup downloaded");
});

document.getElementById("inputRestoreJson").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  file.text().then(txt => {
    const parsed = JSON.parse(txt);
    if (Array.isArray(parsed.assets)) {
      state = parsed;
      saveState(); renderAll();
      document.getElementById("backupModal").hidden = true;
      toast("Backup restored");
    }
  }).catch(() => toast("Invalid JSON file"));
});

document.getElementById("btnResetDemo").addEventListener("click", () => {
  state = structuredClone(DEFAULT_DATA);
  saveState(); renderAll();
  document.getElementById("backupModal").hidden = true;
  toast("Sample data restored");
});

applyLanguage();
renderAll();
