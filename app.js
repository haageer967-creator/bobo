/* ==========================================================================
   AUTOPRIME — Car Showroom ERP Prototype
   Pure vanilla JS. Mock data lives in-memory (DB object). No backend.
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/*  MOCK IMAGE POOL                                                        */
/* ---------------------------------------------------------------------- */
const CAR_IMAGES = [
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=70",
  "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=70",
];

/* ---------------------------------------------------------------------- */
/*  DATABASE (mock, in-memory)                                             */
/* ---------------------------------------------------------------------- */
const DB = {
  nextId: { car: 8, customer: 6, sale: 5, reservation: 4, expense: 7, tx: 10, user: 5 },

  cars: [
    { id: 1, brand: "BMW", model: "320i", year: 2022, color: "أسود", km: 18500, purchasePrice: 950000, salePrice: 1150000, status: "available", image: CAR_IMAGES[0], added: "2026-06-02",
      expenses: [{ type: "صيانة دورية", amount: 3200, date: "2026-06-10", note: "تغيير زيت وفلاتر" }],
      maintenance: [{ title: "فحص شامل", date: "2026-06-05", note: "تم الفحص قبل العرض" }],
      documents: ["رخصة السيارة.pdf", "تقرير الفحص الفني.pdf"] },
    { id: 2, brand: "Mercedes", model: "C200", year: 2021, color: "أبيض لؤلؤي", km: 32000, purchasePrice: 1050000, salePrice: 1280000, status: "reserved", image: CAR_IMAGES[1], added: "2026-05-20",
      expenses: [{ type: "تلميع وتنظيف", amount: 1500, date: "2026-05-22", note: "" }],
      maintenance: [], documents: ["رخصة السيارة.pdf"] },
    { id: 3, brand: "Toyota", model: "Corolla", year: 2023, color: "فضي", km: 9200, purchasePrice: 620000, salePrice: 740000, status: "sold", image: CAR_IMAGES[2], added: "2026-04-14",
      expenses: [], maintenance: [], documents: ["رخصة السيارة.pdf", "عقد بيع سابق.pdf"] },
    { id: 4, brand: "Kia", model: "Sportage", year: 2022, color: "رمادي غامق", km: 21000, purchasePrice: 880000, salePrice: 1040000, status: "available", image: CAR_IMAGES[3], added: "2026-06-15",
      expenses: [{ type: "إصلاح مكيف", amount: 2100, date: "2026-06-16", note: "" }], maintenance: [], documents: [] },
    { id: 5, brand: "Hyundai", model: "Elantra", year: 2021, color: "أزرق", km: 41000, purchasePrice: 560000, salePrice: 665000, status: "maintenance", image: CAR_IMAGES[4], added: "2026-03-30",
      expenses: [{ type: "صيانة فرامل", amount: 2800, date: "2026-06-20", note: "استبدال تيل فرامل أمامي" }],
      maintenance: [{ title: "صيانة فرامل", date: "2026-06-20", note: "جاري العمل" }], documents: [] },
    { id: 6, brand: "Audi", model: "A4", year: 2020, color: "أسود", km: 55000, purchasePrice: 890000, salePrice: 1020000, status: "available", image: CAR_IMAGES[5], added: "2026-02-11",
      expenses: [], maintenance: [], documents: ["رخصة السيارة.pdf"] },
    { id: 7, brand: "Range Rover", model: "Evoque", year: 2022, color: "أبيض", km: 15600, purchasePrice: 1650000, salePrice: 1950000, status: "available", image: CAR_IMAGES[6], added: "2026-06-22",
      expenses: [{ type: "تجهيز وعرض", amount: 4000, date: "2026-06-23", note: "" }], maintenance: [], documents: [] },
  ],

  customers: [
    { id: 1, name: "محمد عبد الله", phone: "01012345678", email: "m.abdullah@mail.com", city: "القاهرة", joined: "2026-01-15", due: 0 },
    { id: 2, name: "سارة إبراهيم", phone: "01123456789", email: "sara.i@mail.com", city: "الجيزة", joined: "2026-02-20", due: 45000 },
    { id: 3, name: "خالد منصور", phone: "01234567890", email: "khaled.m@mail.com", city: "الإسكندرية", joined: "2026-03-05", due: 0 },
    { id: 4, name: "نور الهدى فتحي", phone: "01555667788", email: "nour.f@mail.com", city: "القاهرة", joined: "2026-04-11", due: 20000 },
    { id: 5, name: "عمر يسري", phone: "01098877665", email: "omar.y@mail.com", city: "المنصورة", joined: "2026-05-02", due: 0 },
  ],

  sales: [
    { id: 1, invoice: "INV-1001", carId: 3, customerId: 1, employee: "أحمد الشريف", price: 740000, paid: 740000, date: "2026-06-18", status: "paid" },
    { id: 2, invoice: "INV-1002", carId: 2, customerId: 2, employee: "منى سامي", price: 1280000, paid: 1235000, date: "2026-06-24", status: "partial" },
  ],

  reservations: [
    { id: 1, code: "RES-501", carId: 2, customerId: 2, amount: 45000, resDate: "2026-06-20", expiryDate: "2026-07-05", status: "active" },
    { id: 2, code: "RES-502", carId: 5, customerId: 4, amount: 20000, resDate: "2026-06-10", expiryDate: "2026-06-25", status: "expired" },
  ],

  expenses: [
    { id: 1, type: "صيانة دورية", carId: 1, amount: 3200, date: "2026-06-10", note: "تغيير زيت وفلاتر" },
    { id: 2, type: "تلميع وتنظيف", carId: 2, amount: 1500, date: "2026-05-22", note: "" },
    { id: 3, type: "إصلاح مكيف", carId: 4, amount: 2100, date: "2026-06-16", note: "" },
    { id: 4, type: "صيانة فرامل", carId: 5, amount: 2800, date: "2026-06-20", note: "استبدال تيل فرامل أمامي" },
    { id: 5, type: "تجهيز وعرض", carId: 7, amount: 4000, date: "2026-06-23", note: "" },
    { id: 6, type: "إيجار المعرض", carId: null, amount: 25000, date: "2026-06-01", note: "إيجار شهر يونيو" },
  ],

  treasury: [
    { id: 1, type: "in", desc: "دفعة أولى - حجز RES-501", amount: 45000, date: "2026-06-20", ref: "RES-501" },
    { id: 2, type: "in", desc: "تحصيل فاتورة INV-1001", amount: 740000, date: "2026-06-18", ref: "INV-1001" },
    { id: 3, type: "in", desc: "تحصيل جزئي - INV-1002", amount: 1235000, date: "2026-06-24", ref: "INV-1002" },
    { id: 4, type: "out", desc: "صيانة دورية - BMW 320i", amount: 3200, date: "2026-06-10", ref: "EXP-1" },
    { id: 5, type: "out", desc: "إيجار المعرض - يونيو", amount: 25000, date: "2026-06-01", ref: "EXP-6" },
    { id: 6, type: "out", desc: "رواتب فريق المبيعات", amount: 68000, date: "2026-06-01", ref: "PAYROLL" },
  ],

  users: [
    { id: 1, username: "ahmed.sharif", name: "أحمد الشريف", role: "admin", status: "active", lastLogin: "2026-08-27 09:12", perms: { cars: true, sales: true, customers: true, expenses: true, treasury: true, reports: true, users: true } },
    { id: 2, username: "mona.samy", name: "منى سامي", role: "sales", status: "active", lastLogin: "2026-08-26 17:40", perms: { cars: true, sales: true, customers: true, expenses: false, treasury: false, reports: false, users: false } },
    { id: 3, username: "khaled.tarek", name: "خالد طارق", role: "accountant", status: "active", lastLogin: "2026-08-25 11:05", perms: { cars: false, sales: true, customers: false, expenses: true, treasury: true, reports: true, users: false } },
    { id: 4, username: "yara.hassan", name: "يارا حسن", role: "manager", status: "inactive", lastLogin: "2026-08-11 14:22", perms: { cars: true, sales: true, customers: true, expenses: true, treasury: true, reports: true, users: false } },
  ],

  notifications: [
    { icon: "fa-triangle-exclamation", color: "warning", text: "حجز RES-502 انتهت صلاحيته دون تحويل لبيع", time: "منذ يومين" },
    { icon: "fa-file-invoice-dollar", color: "info", text: "فاتورة INV-1002 بها مبلغ متبقي 45,000 ج.م", time: "منذ 3 ساعات" },
    { icon: "fa-screwdriver-wrench", color: "danger", text: "سيارة Hyundai Elantra ما زالت في الصيانة", time: "منذ يوم" },
    { icon: "fa-circle-check", color: "success", text: "تمت إضافة سيارة Range Rover Evoque للمخزون", time: "منذ 5 أيام" },
  ],
};

/* ---------------------------------------------------------------------- */
/*  HELPERS                                                                 */
/* ---------------------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function money(n) {
  return Number(n || 0).toLocaleString("ar-EG") + " ج.م";
}
function fmtDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("ar-EG", { year: "numeric", month: "short", day: "numeric" });
}
function carById(id) { return DB.cars.find(c => c.id === Number(id)); }
function customerById(id) { return DB.customers.find(c => c.id === Number(id)); }
function nextId(type) { return DB.nextId[type]++; }

function statusBadge(status) {
  const map = {
    available: ["badge-available", "متاحة"],
    reserved: ["badge-reserved", "محجوزة"],
    sold: ["badge-sold", "مباعة"],
    maintenance: ["badge-maintenance", "صيانة"],
    paid: ["badge-paid", "مدفوع بالكامل"],
    partial: ["badge-partial", "دفع جزئي"],
    unpaid: ["badge-unpaid", "غير مدفوع"],
    active: ["badge-active", "سارٍ"],
    expired: ["badge-expired", "منتهي"],
    converted: ["badge-sold", "تم التحويل"],
  };
  const [cls, label] = map[status] || ["badge-available", status];
  return `<span class="badge ${cls}">${label}</span>`;
}
function roleBadge(role) {
  const map = { admin: ["badge-admin", "مدير عام"], manager: ["badge-manager", "مدير معرض"], sales: ["badge-sales", "مبيعات"], accountant: ["badge-accountant", "محاسب"] };
  const [cls, label] = map[role] || ["badge-manager", role];
  return `<span class="badge ${cls}">${label}</span>`;
}
function initials(name) { return name.trim().split(" ").slice(0, 2).map(w => w[0]).join(""); }

/* ---------------------------------------------------------------------- */
/*  TOASTS                                                                  */
/* ---------------------------------------------------------------------- */
function showToast(msg, type = "success") {
  const icons = { success: "fa-circle-check", error: "fa-circle-xmark", info: "fa-circle-info", warning: "fa-triangle-exclamation" };
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.innerHTML = `<i class="fa-solid ${icons[type]}"></i><span>${msg}</span>`;
  $("#toastStack").appendChild(el);
  setTimeout(() => {
    el.classList.add("leaving");
    setTimeout(() => el.remove(), 220);
  }, 3200);
}

/* ---------------------------------------------------------------------- */
/*  MODAL                                                                   */
/* ---------------------------------------------------------------------- */
function openModal(html) {
  $("#modalBox").innerHTML = html;
  $("#modalOverlay").classList.add("open");
}
function closeModal() {
  $("#modalOverlay").classList.remove("open");
  $("#modalBox").innerHTML = "";
}
$("#modalOverlay").addEventListener("click", e => { if (e.target === $("#modalOverlay")) closeModal(); });

/* ---------------------------------------------------------------------- */
/*  CONFIRM DIALOG                                                          */
/* ---------------------------------------------------------------------- */
let confirmCallback = null;
function askConfirm(msg, cb) {
  $("#confirmMsg").textContent = msg;
  confirmCallback = cb;
  $("#confirmOverlay").classList.add("open");
}
$("#confirmCancel").addEventListener("click", () => { $("#confirmOverlay").classList.remove("open"); confirmCallback = null; });
$("#confirmOk").addEventListener("click", () => {
  $("#confirmOverlay").classList.remove("open");
  if (confirmCallback) confirmCallback();
  confirmCallback = null;
});
$("#confirmOverlay").addEventListener("click", e => { if (e.target === $("#confirmOverlay")) { $("#confirmOverlay").classList.remove("open"); confirmCallback = null; } });

/* ---------------------------------------------------------------------- */
/*  SIDEBAR / TOPBAR INTERACTIONS                                           */
/* ---------------------------------------------------------------------- */
$("#burgerBtn").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#sidebarOverlay").classList.add("open"); });
$("#sidebarClose").addEventListener("click", closeSidebar);
$("#sidebarOverlay").addEventListener("click", closeSidebar);
function closeSidebar() { $("#sidebar").classList.remove("open"); $("#sidebarOverlay").classList.remove("open"); }

$("#notifBtn").addEventListener("click", e => { e.stopPropagation(); $("#notifPanel").classList.toggle("open"); $("#userMenu").classList.remove("open"); });
$("#userChip").addEventListener("click", e => { e.stopPropagation(); $("#userMenu").classList.toggle("open"); $("#notifPanel").classList.remove("open"); });
document.addEventListener("click", () => { $("#notifPanel").classList.remove("open"); $("#userMenu").classList.remove("open"); });

function renderNotifPanel() {
  const colorMap = { warning: "background:var(--warning-100);color:var(--warning-600)", info: "background:var(--info-100);color:var(--info-600)", danger: "background:var(--danger-100);color:var(--danger-600)", success: "background:var(--success-100);color:var(--success-600)" };
  $("#notifPanel").innerHTML = DB.notifications.map(n => `
    <div class="notif-item">
      <i class="fa-solid ${n.icon}" style="${colorMap[n.color]};width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0;"></i>
      <div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>`).join("");
  $("#notifDot").style.display = DB.notifications.length ? "block" : "none";
}

$("#globalSearch").addEventListener("input", e => {
  const v = e.target.value.trim();
  if (!v) return;
  if (v.length > 1) navigate("cars", { q: v });
});

/* ---------------------------------------------------------------------- */
/*  ROUTER                                                                   */
/* ---------------------------------------------------------------------- */
const PAGE_TITLES = {
  dashboard: "لوحة التحكم", cars: "السيارات", "car-details": "تفاصيل السيارة", sales: "المبيعات",
  customers: "العملاء", "customer-details": "تفاصيل العميل", reservations: "الحجوزات",
  expenses: "المصروفات والصيانة", treasury: "الخزينة", reports: "التقارير", users: "المستخدمون والصلاحيات",
};

let routeParams = {};

function navigate(page, params = {}) {
  routeParams = params;
  window.location.hash = page + (params.id ? "/" + params.id : "");
  render(page, params);
}

window.addEventListener("hashchange", () => {
  const [page, id] = window.location.hash.replace("#", "").split("/");
  render(page || "dashboard", { ...routeParams, id });
});

function render(page = "dashboard", params = {}) {
  page = page || "dashboard";
  $$(".nav-item").forEach(a => a.classList.toggle("active", a.dataset.page === page || (page === "car-details" && a.dataset.page === "cars") || (page === "customer-details" && a.dataset.page === "customers")));
  $("#breadcrumb").innerHTML = `أوتوبرايم <i class="fa-solid fa-chevron-left" style="font-size:9px;margin:0 4px;"></i> <span class="current">${PAGE_TITLES[page] || ""}</span>`;
  closeSidebar();

  const target = $("#pageContent");
  target.style.opacity = 0;

  const renderers = {
    dashboard: renderDashboard, cars: renderCars, "car-details": () => renderCarDetails(params.id),
    sales: renderSales, customers: renderCustomers, "customer-details": () => renderCustomerDetails(params.id),
    reservations: renderReservations, expenses: renderExpenses, treasury: renderTreasury,
    reports: renderReports, users: renderUsers,
  };

  setTimeout(() => {
    (renderers[page] || renderDashboard)();
    target.style.opacity = 1;
    updateSidebarStat();
    renderNotifPanel();
  }, 90);
}

function updateSidebarStat() {
  $("#sidebarAvailableCount").textContent = DB.cars.filter(c => c.status === "available").length;
}

/* ================================================================================================
   PAGE: DASHBOARD
   ================================================================================================ */
function renderDashboard() {
  const total = DB.cars.length;
  const available = DB.cars.filter(c => c.status === "available").length;
  const reserved = DB.cars.filter(c => c.status === "reserved").length;
  const sold = DB.cars.filter(c => c.status === "sold").length;
  const totalSales = DB.sales.reduce((s, x) => s + x.price, 0);
  const totalExpenses = DB.expenses.reduce((s, x) => s + x.amount, 0);
  const totalProfit = DB.sales.reduce((s, x) => { const c = carById(x.carId); return s + (c ? x.price - c.purchasePrice : 0); }, 0);
  const totalDue = DB.customers.reduce((s, x) => s + x.due, 0);

  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">أهلًا بعودتك، أحمد 👋</h1>
        <p class="page-subtitle">نظرة عامة على أداء المعرض اليوم — ${fmtDate(new Date())}</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline" data-nav="reports"><i class="fa-solid fa-chart-column"></i> عرض التقارير</button>
        <button class="btn btn-gold" data-nav="cars"><i class="fa-solid fa-plus"></i> إضافة سيارة</button>
      </div>
    </div>

    <div class="stat-grid">
      ${statCard("fa-warehouse", "var(--navy-600)", "var(--info-100)", total, "إجمالي السيارات", 100)}
      ${statCard("fa-circle-check", "var(--success-600)", "var(--success-100)", available, "سيارات متاحة", (available / total) * 100)}
      ${statCard("fa-bookmark", "var(--warning-600)", "var(--warning-100)", reserved, "سيارات محجوزة", (reserved / total) * 100)}
      ${statCard("fa-flag-checkered", "var(--info-600)", "var(--info-100)", sold, "سيارات مباعة", (sold / total) * 100)}
    </div>

    <div class="kpi-mini-row">
      <div class="kpi-mini"><div class="lbl">إجمالي المبيعات</div><div class="val">${money(totalSales)}</div></div>
      <div class="kpi-mini"><div class="lbl">إجمالي الأرباح</div><div class="val" style="color:var(--success-600)">${money(totalProfit)}</div></div>
      <div class="kpi-mini"><div class="lbl">المصروفات</div><div class="val" style="color:var(--danger-600)">${money(totalExpenses)}</div></div>
      <div class="kpi-mini"><div class="lbl">المبالغ المستحقة</div><div class="val" style="color:var(--warning-600)">${money(totalDue)}</div></div>
    </div>

    <div class="dash-grid">
      <div class="dash-col">
        <div class="panel">
          <div class="panel-head">
            <div><h3>أداء المبيعات</h3><div class="sub">آخر 6 أشهر</div></div>
          </div>
          <div class="panel-body"><canvas id="salesChart" height="150"></canvas></div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div><h3>آخر السيارات المضافة</h3></div>
            <button class="btn btn-ghost btn-sm" data-nav="cars">عرض الكل</button>
          </div>
          <div class="panel-body no-pad table-scroll">
            <table class="data-table">
              <thead><tr><th>السيارة</th><th>السنة</th><th>سعر البيع</th><th>الحالة</th><th>تاريخ الإضافة</th></tr></thead>
              <tbody>
                ${[...DB.cars].sort((a, b) => new Date(b.added) - new Date(a.added)).slice(0, 5).map(c => `
                  <tr style="cursor:pointer" data-nav="car-details" data-id="${c.id}">
                    <td class="cell-thumb"><img src="${c.image}" alt=""><span class="cell-strong">${c.brand} ${c.model}</span></td>
                    <td>${c.year}</td><td>${money(c.salePrice)}</td><td>${statusBadge(c.status)}</td><td>${fmtDate(c.added)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="dash-col">
        <div class="panel">
          <div class="panel-head"><h3>الأرباح الشهرية</h3></div>
          <div class="panel-body"><canvas id="profitChart" height="170"></canvas></div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>الأكثر مبيعًا</h3></div>
          <div class="panel-body" style="padding-top:6px;">
            ${["Toyota Corolla", "Kia Sportage", "Mercedes C200"].map((n, i) => `
              <div style="display:flex;align-items:center;gap:12px;padding:10px 0;${i < 2 ? "border-bottom:1px solid var(--border-soft)" : ""}">
                <div class="avatar-circle" style="background:${["var(--gold-500)", "var(--navy-600)", "var(--text-400)"][i]};color:${i === 0 ? "var(--ink-900)" : "#fff"}">#${i + 1}</div>
                <div style="flex:1"><div style="font-weight:700;font-size:13.5px;">${n}</div><div style="font-size:11.5px;color:var(--text-500);">${3 - i} عمليات بيع هذا الشهر</div></div>
              </div>`).join("")}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>تنبيهات مهمة</h3></div>
          <div class="panel-body" style="padding-top:6px;">
            ${DB.notifications.slice(0, 4).map(n => `
              <div style="display:flex;gap:10px;padding:9px 0;">
                <i class="fa-solid ${n.icon}" style="color:var(--${n.color}-600);width:20px;padding-top:2px;"></i>
                <div><div style="font-size:12.5px;font-weight:600;line-height:1.5;">${n.text}</div><div style="font-size:11px;color:var(--text-400);">${n.time}</div></div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  drawSalesChart();
  drawProfitChart();
}

function statCard(icon, iconColor, iconBg, value, label, pct) {
  return `
    <div class="stat-card">
      <div class="stat-top">
        <div class="stat-icon" style="background:${iconBg};color:${iconColor}"><i class="fa-solid ${icon}"></i></div>
      </div>
      <div class="stat-value">${value}</div>
      <div class="stat-label">${label}</div>
      <div class="gauge-strip"><span style="width:${Math.min(pct, 100)}%"></span></div>
    </div>`;
}

function drawSalesChart() {
  const ctx = $("#salesChart");
  if (!ctx) return;
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس"],
      datasets: [{
        label: "المبيعات (ج.م)", data: [620000, 890000, 1040000, 1350000, 1180000, 2020000],
        borderColor: "#C9A227", backgroundColor: "rgba(201,162,39,.12)", fill: true, tension: .4, borderWidth: 3, pointRadius: 4, pointBackgroundColor: "#C9A227",
      }],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { ticks: { callback: v => (v / 1000) + "ك" }, grid: { color: "#EEF0F4" } }, x: { grid: { display: false } } },
    },
  });
}
function drawProfitChart() {
  const ctx = $("#profitChart");
  if (!ctx) return;
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس"],
      datasets: [{ label: "الأرباح", data: [80000, 120000, 150000, 190000, 160000, 240000], backgroundColor: "#1B2A4A", borderRadius: 6, maxBarThickness: 26 }],
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => (v / 1000) + "ك" }, grid: { color: "#EEF0F4" } }, x: { grid: { display: false } } } },
  });
}

/* ================================================================================================
   PAGE: CARS
   ================================================================================================ */
let carFilters = { q: "", status: "all", brand: "all" };

function renderCars() {
  if (routeParams.q) { carFilters.q = routeParams.q; routeParams.q = null; }
  const brands = [...new Set(DB.cars.map(c => c.brand))];

  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">إدارة السيارات</h1><p class="page-subtitle">${DB.cars.length} سيارة في المخزون</p></div>
      <div class="header-actions">
        <button class="btn btn-gold" id="addCarBtn"><i class="fa-solid fa-plus"></i> إضافة سيارة</button>
      </div>
    </div>

    <div class="panel">
      <div class="filter-bar">
        <div class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input id="carSearch" placeholder="ابحث بالماركة أو الموديل..." value="${carFilters.q}"></div>
        <select class="select-field" id="carStatusFilter">
          <option value="all">كل الحالات</option>
          <option value="available">متاحة</option>
          <option value="reserved">محجوزة</option>
          <option value="sold">مباعة</option>
          <option value="maintenance">صيانة</option>
        </select>
        <select class="select-field" id="carBrandFilter">
          <option value="all">كل الماركات</option>
          ${brands.map(b => `<option value="${b}">${b}</option>`).join("")}
        </select>
      </div>
      <div class="table-scroll" id="carsTableWrap"></div>
    </div>
  `;

  $("#addCarBtn").addEventListener("click", () => openCarModal());
  $("#carSearch").addEventListener("input", e => { carFilters.q = e.target.value; renderCarsTable(); });
  $("#carStatusFilter").addEventListener("change", e => { carFilters.status = e.target.value; renderCarsTable(); });
  $("#carBrandFilter").addEventListener("change", e => { carFilters.brand = e.target.value; renderCarsTable(); });

  renderCarsTable();
}

function renderCarsTable() {
  let list = DB.cars.filter(c => {
    const matchQ = (c.brand + " " + c.model).toLowerCase().includes(carFilters.q.toLowerCase());
    const matchStatus = carFilters.status === "all" || c.status === carFilters.status;
    const matchBrand = carFilters.brand === "all" || c.brand === carFilters.brand;
    return matchQ && matchStatus && matchBrand;
  });

  if (!list.length) {
    $("#carsTableWrap").innerHTML = emptyState("fa-car-side", "لا توجد سيارات مطابقة", "جرّب تعديل البحث أو الفلاتر، أو أضف سيارة جديدة للمخزون.");
    return;
  }

  $("#carsTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr>
        <th>السيارة</th><th>السنة</th><th>اللون</th><th>الكيلومترات</th><th>سعر الشراء</th><th>سعر البيع</th><th>الحالة</th><th>الربح المتوقع</th><th>إجراءات</th>
      </tr></thead>
      <tbody>
        ${list.map(c => `
          <tr>
            <td class="cell-thumb" style="cursor:pointer" data-nav="car-details" data-id="${c.id}"><img src="${c.image}" alt=""><span class="cell-strong">${c.brand} ${c.model}</span></td>
            <td>${c.year}</td>
            <td>${c.color}</td>
            <td>${c.km.toLocaleString("ar-EG")} كم</td>
            <td>${money(c.purchasePrice)}</td>
            <td class="cell-strong">${money(c.salePrice)}</td>
            <td>${statusBadge(c.status)}</td>
            <td style="color:var(--success-600);font-weight:700;">${money(c.salePrice - c.purchasePrice)}</td>
            <td>
              <div class="row-actions">
                <button class="icon-btn" title="عرض" data-nav="car-details" data-id="${c.id}"><i class="fa-solid fa-eye"></i></button>
                <button class="icon-btn" title="تعديل" data-action="edit-car" data-id="${c.id}"><i class="fa-solid fa-pen"></i></button>
                ${c.status === "available" ? `<button class="icon-btn" title="حجز" data-action="reserve-car" data-id="${c.id}"><i class="fa-solid fa-bookmark"></i></button>` : ""}
                ${(c.status === "available" || c.status === "reserved") ? `<button class="icon-btn" title="بيع" data-action="sell-car" data-id="${c.id}"><i class="fa-solid fa-tag"></i></button>` : ""}
                <button class="icon-btn" title="حذف" data-action="delete-car" data-id="${c.id}"><i class="fa-solid fa-trash" style="color:var(--danger-600)"></i></button>
              </div>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}

function emptyState(icon, title, text) {
  return `<div class="empty-state"><i class="fa-solid ${icon}"></i><h4>${title}</h4><p>${text}</p></div>`;
}

function openCarModal(carId) {
  const car = carId ? carById(carId) : null;
  openModal(`
    <div class="modal-head"><h3>${car ? "تعديل بيانات السيارة" : "إضافة سيارة جديدة"}</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <form id="carForm">
        <div class="form-grid">
          <div class="form-group"><label>الماركة</label><input name="brand" required value="${car ? car.brand : ""}" placeholder="مثال: Toyota"></div>
          <div class="form-group"><label>الموديل</label><input name="model" required value="${car ? car.model : ""}" placeholder="مثال: Corolla"></div>
          <div class="form-group"><label>سنة الصنع</label><input name="year" type="number" required value="${car ? car.year : 2024}" min="1990" max="2027"></div>
          <div class="form-group"><label>اللون</label><input name="color" required value="${car ? car.color : ""}"></div>
          <div class="form-group"><label>الكيلومترات</label><input name="km" type="number" required value="${car ? car.km : 0}"></div>
          <div class="form-group"><label>الحالة</label>
            <select name="status">
              <option value="available" ${car && car.status === "available" ? "selected" : ""}>متاحة</option>
              <option value="reserved" ${car && car.status === "reserved" ? "selected" : ""}>محجوزة</option>
              <option value="sold" ${car && car.status === "sold" ? "selected" : ""}>مباعة</option>
              <option value="maintenance" ${car && car.status === "maintenance" ? "selected" : ""}>صيانة</option>
            </select>
          </div>
          <div class="form-group"><label>سعر الشراء (ج.م)</label><input name="purchasePrice" type="number" required value="${car ? car.purchasePrice : ""}"></div>
          <div class="form-group"><label>سعر البيع (ج.م)</label><input name="salePrice" type="number" required value="${car ? car.salePrice : ""}"></div>
        </div>
      </form>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">إلغاء</button>
      <button class="btn btn-gold" id="saveCarBtn">${car ? "حفظ التعديلات" : "إضافة السيارة"}</button>
    </div>
  `);

  $("#saveCarBtn").addEventListener("click", () => {
    const form = $("#carForm");
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    if (car) {
      Object.assign(car, { brand: data.brand, model: data.model, year: +data.year, color: data.color, km: +data.km, status: data.status, purchasePrice: +data.purchasePrice, salePrice: +data.salePrice });
      showToast("تم حفظ تعديلات السيارة بنجاح", "success");
    } else {
      DB.cars.unshift({ id: nextId("car"), brand: data.brand, model: data.model, year: +data.year, color: data.color, km: +data.km, status: data.status, purchasePrice: +data.purchasePrice, salePrice: +data.salePrice, image: CAR_IMAGES[Math.floor(Math.random() * CAR_IMAGES.length)], added: new Date().toISOString().slice(0, 10), expenses: [], maintenance: [], documents: [] });
      showToast("تمت إضافة السيارة بنجاح", "success");
    }
    closeModal();
    if (document.querySelector('.nav-item.active')?.dataset.page === 'cars') renderCarsTable();
    updateSidebarStat();
  });
}

function openQuickStatusModal(carId, targetStatus) {
  const car = carById(carId);
  const isSale = targetStatus === "sold";
  openModal(`
    <div class="modal-head"><h3>${isSale ? "إنشاء عملية بيع" : "حجز سيارة"}</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <div style="display:flex;gap:12px;align-items:center;background:var(--bg-subtle);border-radius:12px;padding:12px;margin-bottom:18px;">
        <img src="${car.image}" style="width:70px;height:50px;object-fit:cover;border-radius:8px;">
        <div><strong>${car.brand} ${car.model}</strong><div style="font-size:12px;color:var(--text-500)">${money(car.salePrice)}</div></div>
      </div>
      <form id="quickForm">
        <div class="form-group"><label>العميل</label>
          <select name="customerId" required>
            <option value="">اختر عميل...</option>
            ${DB.customers.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
          </select>
        </div>
        ${isSale ? `
          <div class="form-grid">
            <div class="form-group"><label>سعر البيع النهائي</label><input name="price" type="number" required value="${car.salePrice}"></div>
            <div class="form-group"><label>المبلغ المدفوع</label><input name="paid" type="number" required value="${car.salePrice}"></div>
          </div>` : `
          <div class="form-grid">
            <div class="form-group"><label>مبلغ الحجز</label><input name="amount" type="number" required value="20000"></div>
            <div class="form-group"><label>تاريخ انتهاء الحجز</label><input name="expiry" type="date" required></div>
          </div>`}
      </form>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">إلغاء</button>
      <button class="btn btn-gold" id="quickSaveBtn">${isSale ? "تأكيد البيع" : "تأكيد الحجز"}</button>
    </div>
  `);

  $("#quickSaveBtn").addEventListener("click", () => {
    const form = $("#quickForm");
    if (!form.reportValidity()) return;
    const fd = Object.fromEntries(new FormData(form).entries());
    if (isSale) {
      const price = +fd.price, paid = +fd.paid;
      DB.sales.unshift({ id: nextId("sale"), invoice: "INV-" + (1000 + DB.sales.length + 3), carId: car.id, customerId: +fd.customerId, employee: "أحمد الشريف", price, paid, date: new Date().toISOString().slice(0, 10), status: paid >= price ? "paid" : "partial" });
      DB.treasury.unshift({ id: nextId("tx"), type: "in", desc: `تحصيل فاتورة بيع - ${car.brand} ${car.model}`, amount: paid, date: new Date().toISOString().slice(0, 10), ref: "INV" });
      car.status = "sold";
      showToast("تم تسجيل عملية البيع بنجاح", "success");
    } else {
      DB.reservations.unshift({ id: nextId("reservation"), code: "RES-" + (500 + DB.reservations.length + 3), carId: car.id, customerId: +fd.customerId, amount: +fd.amount, resDate: new Date().toISOString().slice(0, 10), expiryDate: fd.expiry, status: "active" });
      DB.treasury.unshift({ id: nextId("tx"), type: "in", desc: `دفعة حجز - ${car.brand} ${car.model}`, amount: +fd.amount, date: new Date().toISOString().slice(0, 10), ref: "RES" });
      car.status = "reserved";
      showToast("تم تسجيل الحجز بنجاح", "success");
    }
    closeModal();
    render(window.location.hash.replace("#", "").split("/")[0] || "dashboard");
  });
}

/* ================================================================================================
   PAGE: CAR DETAILS
   ================================================================================================ */
function renderCarDetails(id) {
  const car = carById(id);
  if (!car) { $("#pageContent").innerHTML = emptyState("fa-car-side", "السيارة غير موجودة", "ربما تم حذفها."); return; }
  const totalCarExpenses = car.expenses.reduce((s, e) => s + e.amount, 0);
  const actualCost = car.purchasePrice + totalCarExpenses;
  const netProfit = car.salePrice - actualCost;

  $("#pageContent").innerHTML = `
    <button class="btn btn-ghost btn-sm" style="margin-bottom:16px;" data-nav="cars"><i class="fa-solid fa-arrow-right"></i> العودة لقائمة السيارات</button>

    <div class="page-header">
      <div><h1 class="page-title">${car.brand} ${car.model} — ${car.year}</h1><p class="page-subtitle">أُضيفت بتاريخ ${fmtDate(car.added)}</p></div>
      <div class="header-actions">
        ${statusBadge(car.status)}
        <button class="btn btn-ghost" data-action="edit-car" data-id="${car.id}"><i class="fa-solid fa-pen"></i> تعديل</button>
        <button class="btn btn-danger" data-action="delete-car" data-id="${car.id}"><i class="fa-solid fa-trash"></i> حذف</button>
      </div>
    </div>

    <div class="detail-hero">
      <div>
        <img src="${car.image}" class="detail-gallery-main" id="mainGalleryImg">
        <div class="detail-gallery-thumbs">
          ${CAR_IMAGES.slice(0, 5).map((img, i) => `<img src="${img}" class="${img === car.image ? "active" : ""}" data-thumb="${img}">`).join("")}
        </div>
      </div>
      <div class="profit-box">
        <div class="lbl">صافي الربح المتوقع</div>
        <div class="val">${money(netProfit)}</div>
        <div class="profit-breakdown">
          <div><span>سعر الشراء</span><span>${money(car.purchasePrice)}</span></div>
          <div><span>المصروفات</span><span>${money(totalCarExpenses)}</span></div>
          <div><span>التكلفة الفعلية</span><span>${money(actualCost)}</span></div>
          <div><span>سعر البيع</span><span>${money(car.salePrice)}</span></div>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="tabs">
        <div class="tab-item active" data-tab="info">بيانات السيارة</div>
        <div class="tab-item" data-tab="history">سجل العمليات</div>
        <div class="tab-item" data-tab="maintenance">الصيانة</div>
        <div class="tab-item" data-tab="documents">المستندات</div>
      </div>
      <div class="panel-body" id="tabContent"></div>
    </div>
  `;

  $("#mainGalleryImg").src = car.image;
  $$('[data-thumb]').forEach(t => t.addEventListener("click", () => { $("#mainGalleryImg").src = t.dataset.thumb; $$('[data-thumb]').forEach(x => x.classList.remove("active")); t.classList.add("active"); }));

  $$(".tab-item").forEach(tab => tab.addEventListener("click", () => {
    $$(".tab-item").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderCarTab(tab.dataset.tab, car);
  }));
  renderCarTab("info", car);
}

function renderCarTab(tab, car) {
  const wrap = $("#tabContent");
  if (tab === "info") {
    wrap.innerHTML = `
      <div class="info-grid">
        <div class="info-item"><div class="lbl">الماركة</div><div class="val">${car.brand}</div></div>
        <div class="info-item"><div class="lbl">الموديل</div><div class="val">${car.model}</div></div>
        <div class="info-item"><div class="lbl">سنة الصنع</div><div class="val">${car.year}</div></div>
        <div class="info-item"><div class="lbl">اللون</div><div class="val">${car.color}</div></div>
        <div class="info-item"><div class="lbl">الكيلومترات</div><div class="val">${car.km.toLocaleString("ar-EG")} كم</div></div>
        <div class="info-item"><div class="lbl">الحالة</div><div class="val">${statusBadge(car.status)}</div></div>
        <div class="info-item"><div class="lbl">سعر الشراء</div><div class="val">${money(car.purchasePrice)}</div></div>
        <div class="info-item"><div class="lbl">سعر البيع</div><div class="val">${money(car.salePrice)}</div></div>
      </div>`;
  } else if (tab === "history") {
    const events = [{ date: car.added, event: "تمت إضافة السيارة للمخزون" }, ...(car.status !== "available" ? [{ date: car.added, event: `تغيّرت الحالة إلى: ${statusBadge(car.status)}` }] : [])];
    wrap.innerHTML = events.length ? `<div class="timeline">${events.map(e => `<div class="timeline-item"><div class="t-title">${e.event}</div><div class="t-meta">${fmtDate(e.date)}</div></div>`).join("")}</div>` : emptyState("fa-clock-rotate-left", "لا يوجد سجل عمليات بعد", "سيظهر هنا كل تحديث يطرأ على هذه السيارة.");
  } else if (tab === "maintenance") {
    wrap.innerHTML = car.expenses.length ? `
      <table class="data-table"><thead><tr><th>النوع</th><th>القيمة</th><th>التاريخ</th><th>ملاحظات</th></tr></thead>
      <tbody>${car.expenses.map(e => `<tr><td class="cell-strong">${e.type}</td><td>${money(e.amount)}</td><td>${fmtDate(e.date)}</td><td>${e.note || "—"}</td></tr>`).join("")}</tbody></table>`
      : emptyState("fa-screwdriver-wrench", "لا توجد سجلات صيانة", "لم يتم تسجيل أي مصروفات صيانة لهذه السيارة بعد.");
  } else if (tab === "documents") {
    wrap.innerHTML = car.documents.length ? `
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${car.documents.map(d => `<div style="display:flex;align-items:center;justify-content:between;gap:10px;padding:12px 14px;background:var(--bg-subtle);border-radius:10px;">
          <i class="fa-solid fa-file-pdf" style="color:var(--danger-600);font-size:17px;"></i><span style="flex:1;font-weight:600;font-size:13.5px;">${d}</span>
          <button class="btn btn-ghost btn-sm" onclick="showToast('هذا إجراء تجريبي في الـPrototype','info')"><i class="fa-solid fa-download"></i></button></div>`).join("")}
      </div>` : emptyState("fa-folder-open", "لا توجد مستندات مرفوعة", "أضف رخصة السيارة أو تقارير الفحص هنا.");
  }
}

/* ================================================================================================
   PAGE: SALES
   ================================================================================================ */
function renderSales() {
  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">المبيعات</h1><p class="page-subtitle">${DB.sales.length} عملية بيع مسجّلة</p></div>
      <div class="header-actions"><button class="btn btn-gold" id="addSaleBtn"><i class="fa-solid fa-plus"></i> عملية بيع جديدة</button></div>
    </div>
    <div class="panel">
      <div class="table-scroll" id="salesTableWrap"></div>
    </div>
  `;
  $("#addSaleBtn").addEventListener("click", openSaleModal);
  renderSalesTable();
}

function renderSalesTable() {
  if (!DB.sales.length) { $("#salesTableWrap").innerHTML = emptyState("fa-file-invoice-dollar", "لا توجد عمليات بيع بعد", "ستظهر فواتير البيع هنا بمجرد تسجيل أول عملية."); return; }
  $("#salesTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr><th>رقم الفاتورة</th><th>السيارة</th><th>العميل</th><th>الموظف</th><th>السعر</th><th>المدفوع</th><th>المتبقي</th><th>التاريخ</th><th>الحالة</th></tr></thead>
      <tbody>
        ${DB.sales.map(s => { const car = carById(s.carId), cust = customerById(s.customerId), remaining = s.price - s.paid; return `
          <tr>
            <td class="cell-strong">${s.invoice}</td>
            <td style="cursor:pointer" data-nav="car-details" data-id="${car?.id}">${car ? car.brand + " " + car.model : "—"}</td>
            <td style="cursor:pointer" data-nav="customer-details" data-id="${cust?.id}">${cust ? cust.name : "—"}</td>
            <td>${s.employee}</td>
            <td>${money(s.price)}</td>
            <td style="color:var(--success-600);font-weight:700;">${money(s.paid)}</td>
            <td style="color:${remaining > 0 ? "var(--danger-600)" : "var(--text-500)"};font-weight:700;">${money(remaining)}</td>
            <td>${fmtDate(s.date)}</td>
            <td>${statusBadge(s.status)}</td>
          </tr>`; }).join("")}
      </tbody>
    </table>`;
}

function openSaleModal() {
  const availableCars = DB.cars.filter(c => c.status === "available" || c.status === "reserved");
  openModal(`
    <div class="modal-head"><h3>تسجيل عملية بيع جديدة</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <form id="saleForm">
        <div class="form-group full"><label>السيارة</label>
          <select name="carId" id="saleCarSelect" required>
            <option value="">اختر سيارة متاحة أو محجوزة...</option>
            ${availableCars.map(c => `<option value="${c.id}" data-price="${c.salePrice}">${c.brand} ${c.model} — ${money(c.salePrice)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group full"><label>العميل</label>
          <select name="customerId" required><option value="">اختر عميل...</option>${DB.customers.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}</select>
        </div>
        <div class="form-grid">
          <div class="form-group"><label>السعر النهائي</label><input name="price" id="salePriceInput" type="number" required></div>
          <div class="form-group"><label>المبلغ المدفوع</label><input name="paid" type="number" required></div>
        </div>
      </form>
    </div>
    <div class="modal-foot"><button class="btn btn-ghost" onclick="closeModal()">إلغاء</button><button class="btn btn-gold" id="saveSaleBtn">تأكيد البيع</button></div>
  `);
  $("#saleCarSelect").addEventListener("change", e => { const opt = e.target.selectedOptions[0]; $("#salePriceInput").value = opt.dataset.price || ""; });
  $("#saveSaleBtn").addEventListener("click", () => {
    const form = $("#saleForm");
    if (!form.reportValidity()) return;
    const fd = Object.fromEntries(new FormData(form).entries());
    const car = carById(fd.carId), price = +fd.price, paid = +fd.paid;
    DB.sales.unshift({ id: nextId("sale"), invoice: "INV-" + (1000 + DB.sales.length + 3), carId: car.id, customerId: +fd.customerId, employee: "أحمد الشريف", price, paid, date: new Date().toISOString().slice(0, 10), status: paid >= price ? "paid" : "partial" });
    DB.treasury.unshift({ id: nextId("tx"), type: "in", desc: `تحصيل فاتورة بيع - ${car.brand} ${car.model}`, amount: paid, date: new Date().toISOString().slice(0, 10), ref: "INV" });
    car.status = "sold";
    showToast("تم تسجيل عملية البيع بنجاح", "success");
    closeModal();
    renderSalesTable();
    updateSidebarStat();
  });
}

/* ================================================================================================
   PAGE: CUSTOMERS
   ================================================================================================ */
let customerQuery = "";
function renderCustomers() {
  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">العملاء</h1><p class="page-subtitle">${DB.customers.length} عميل مسجّل</p></div>
      <div class="header-actions"><button class="btn btn-gold" id="addCustomerBtn"><i class="fa-solid fa-user-plus"></i> إضافة عميل</button></div>
    </div>
    <div class="panel">
      <div class="filter-bar"><div class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input id="custSearch" placeholder="ابحث بالاسم أو الهاتف..."></div></div>
      <div class="table-scroll" id="custTableWrap"></div>
    </div>
  `;
  $("#addCustomerBtn").addEventListener("click", () => openCustomerModal());
  $("#custSearch").addEventListener("input", e => { customerQuery = e.target.value; renderCustomersTable(); });
  renderCustomersTable();
}

function renderCustomersTable() {
  const list = DB.customers.filter(c => (c.name + c.phone).includes(customerQuery));
  if (!list.length) { $("#custTableWrap").innerHTML = emptyState("fa-users", "لا يوجد عملاء مطابقون", "جرّب مصطلح بحث مختلف أو أضف عميلًا جديدًا."); return; }
  $("#custTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr><th>العميل</th><th>الهاتف</th><th>المدينة</th><th>تاريخ التسجيل</th><th>المستحق</th><th>إجراءات</th></tr></thead>
      <tbody>
        ${list.map(c => `
          <tr>
            <td class="cell-thumb" style="cursor:pointer" data-nav="customer-details" data-id="${c.id}"><div class="avatar-circle">${initials(c.name)}</div><span class="cell-strong">${c.name}</span></td>
            <td>${c.phone}</td><td>${c.city}</td><td>${fmtDate(c.joined)}</td>
            <td style="color:${c.due > 0 ? "var(--warning-600)" : "var(--success-600)"};font-weight:700;">${money(c.due)}</td>
            <td><div class="row-actions">
              <button class="icon-btn" title="عرض" data-nav="customer-details" data-id="${c.id}"><i class="fa-solid fa-eye"></i></button>
              <button class="icon-btn" title="تعديل" data-action="edit-customer" data-id="${c.id}"><i class="fa-solid fa-pen"></i></button>
              <button class="icon-btn" title="حذف" data-action="delete-customer" data-id="${c.id}"><i class="fa-solid fa-trash" style="color:var(--danger-600)"></i></button>
            </div></td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}

function openCustomerModal(id) {
  const c = id ? customerById(id) : null;
  openModal(`
    <div class="modal-head"><h3>${c ? "تعديل بيانات العميل" : "إضافة عميل جديد"}</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <form id="custForm">
        <div class="form-group full"><label>الاسم بالكامل</label><input name="name" required value="${c ? c.name : ""}"></div>
        <div class="form-grid">
          <div class="form-group"><label>رقم الهاتف</label><input name="phone" required value="${c ? c.phone : ""}"></div>
          <div class="form-group"><label>البريد الإلكتروني</label><input name="email" type="email" value="${c ? c.email : ""}"></div>
          <div class="form-group full"><label>المدينة</label><input name="city" required value="${c ? c.city : ""}"></div>
        </div>
      </form>
    </div>
    <div class="modal-foot"><button class="btn btn-ghost" onclick="closeModal()">إلغاء</button><button class="btn btn-gold" id="saveCustBtn">${c ? "حفظ التعديلات" : "إضافة العميل"}</button></div>
  `);
  $("#saveCustBtn").addEventListener("click", () => {
    const form = $("#custForm");
    if (!form.reportValidity()) return;
    const fd = Object.fromEntries(new FormData(form).entries());
    if (c) { Object.assign(c, fd); showToast("تم تحديث بيانات العميل", "success"); }
    else { DB.customers.unshift({ id: nextId("customer"), ...fd, joined: new Date().toISOString().slice(0, 10), due: 0 }); showToast("تمت إضافة العميل بنجاح", "success"); }
    closeModal();
    renderCustomersTable();
  });
}

function renderCustomerDetails(id) {
  const c = customerById(id);
  if (!c) { $("#pageContent").innerHTML = emptyState("fa-user", "العميل غير موجود", ""); return; }
  const purchases = DB.sales.filter(s => s.customerId === c.id);
  $("#pageContent").innerHTML = `
    <button class="btn btn-ghost btn-sm" style="margin-bottom:16px;" data-nav="customers"><i class="fa-solid fa-arrow-right"></i> العودة لقائمة العملاء</button>
    <div class="page-header">
      <div style="display:flex;align-items:center;gap:14px;">
        <div class="avatar-circle" style="width:54px;height:54px;font-size:18px;">${initials(c.name)}</div>
        <div><h1 class="page-title">${c.name}</h1><p class="page-subtitle">عميل منذ ${fmtDate(c.joined)} — ${c.city}</p></div>
      </div>
      <div class="header-actions"><button class="btn btn-ghost" data-action="edit-customer" data-id="${c.id}"><i class="fa-solid fa-pen"></i> تعديل</button></div>
    </div>
    <div class="kpi-mini-row">
      <div class="kpi-mini"><div class="lbl">رقم الهاتف</div><div class="val" style="font-size:15px;">${c.phone}</div></div>
      <div class="kpi-mini"><div class="lbl">البريد الإلكتروني</div><div class="val" style="font-size:15px;">${c.email || "—"}</div></div>
      <div class="kpi-mini"><div class="lbl">عدد السيارات المشتراة</div><div class="val">${purchases.length}</div></div>
      <div class="kpi-mini"><div class="lbl">المبلغ المستحق</div><div class="val" style="color:var(--warning-600)">${money(c.due)}</div></div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>السيارات المُشتراة</h3></div>
      <div class="table-scroll">
        ${purchases.length ? `<table class="data-table"><thead><tr><th>الفاتورة</th><th>السيارة</th><th>السعر</th><th>المدفوع</th><th>التاريخ</th><th>الحالة</th></tr></thead>
        <tbody>${purchases.map(s => { const car = carById(s.carId); return `<tr><td class="cell-strong">${s.invoice}</td><td>${car ? car.brand + " " + car.model : "—"}</td><td>${money(s.price)}</td><td>${money(s.paid)}</td><td>${fmtDate(s.date)}</td><td>${statusBadge(s.status)}</td></tr>`; }).join("")}</tbody></table>`
        : emptyState("fa-car", "لا توجد مشتريات بعد", "لم يشترِ هذا العميل أي سيارة حتى الآن.")}
      </div>
    </div>
  `;
}

/* ================================================================================================
   PAGE: RESERVATIONS
   ================================================================================================ */
function renderReservations() {
  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">الحجوزات</h1><p class="page-subtitle">${DB.reservations.length} حجز مسجّل</p></div>
      <div class="header-actions"><button class="btn btn-gold" id="addResBtn"><i class="fa-solid fa-plus"></i> حجز جديد</button></div>
    </div>
    <div class="panel"><div class="table-scroll" id="resTableWrap"></div></div>
  `;
  $("#addResBtn").addEventListener("click", () => {
    const available = DB.cars.filter(c => c.status === "available");
    if (!available.length) { showToast("لا توجد سيارات متاحة للحجز حاليًا", "warning"); return; }
    openQuickStatusModal(available[0].id, "reserved");
  });
  renderReservationsTable();
}

function renderReservationsTable() {
  if (!DB.reservations.length) { $("#resTableWrap").innerHTML = emptyState("fa-bookmark", "لا توجد حجوزات", "ستظهر الحجوزات هنا فور تسجيل أول حجز."); return; }
  $("#resTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr><th>الكود</th><th>السيارة</th><th>العميل</th><th>مبلغ الحجز</th><th>تاريخ الحجز</th><th>تاريخ الانتهاء</th><th>الحالة</th><th>إجراءات</th></tr></thead>
      <tbody>
        ${DB.reservations.map(r => { const car = carById(r.carId), cust = customerById(r.customerId); return `
          <tr>
            <td class="cell-strong">${r.code}</td>
            <td style="cursor:pointer" data-nav="car-details" data-id="${car?.id}">${car ? car.brand + " " + car.model : "—"}</td>
            <td>${cust ? cust.name : "—"}</td>
            <td>${money(r.amount)}</td><td>${fmtDate(r.resDate)}</td><td>${fmtDate(r.expiryDate)}</td>
            <td>${statusBadge(r.status)}</td>
            <td>${r.status === "active" ? `<button class="btn btn-sm btn-success" data-action="convert-res" data-id="${r.id}"><i class="fa-solid fa-right-left"></i> تحويل لبيع</button>` : "—"}</td>
          </tr>`; }).join("")}
      </tbody>
    </table>`;
}

/* ================================================================================================
   PAGE: EXPENSES
   ================================================================================================ */
function renderExpenses() {
  const total = DB.expenses.reduce((s, e) => s + e.amount, 0);
  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">المصروفات والصيانة</h1><p class="page-subtitle">إجمالي المصروفات: ${money(total)}</p></div>
      <div class="header-actions"><button class="btn btn-gold" id="addExpBtn"><i class="fa-solid fa-plus"></i> مصروف جديد</button></div>
    </div>
    <div class="panel"><div class="table-scroll" id="expTableWrap"></div></div>
  `;
  $("#addExpBtn").addEventListener("click", () => openExpenseModal());
  renderExpensesTable();
}
function renderExpensesTable() {
  if (!DB.expenses.length) { $("#expTableWrap").innerHTML = emptyState("fa-screwdriver-wrench", "لا توجد مصروفات مسجلة", "أضف أول مصروف صيانة أو تشغيل."); return; }
  $("#expTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr><th>النوع</th><th>السيارة المرتبطة</th><th>القيمة</th><th>التاريخ</th><th>ملاحظات</th><th>إجراءات</th></tr></thead>
      <tbody>
        ${DB.expenses.map(e => { const car = e.carId ? carById(e.carId) : null; return `
          <tr>
            <td class="cell-strong">${e.type}</td><td>${car ? car.brand + " " + car.model : "مصروف عام"}</td>
            <td style="color:var(--danger-600);font-weight:700;">${money(e.amount)}</td><td>${fmtDate(e.date)}</td><td>${e.note || "—"}</td>
            <td><div class="row-actions">
              <button class="icon-btn" data-action="edit-expense" data-id="${e.id}"><i class="fa-solid fa-pen"></i></button>
              <button class="icon-btn" data-action="delete-expense" data-id="${e.id}"><i class="fa-solid fa-trash" style="color:var(--danger-600)"></i></button>
            </div></td>
          </tr>`; }).join("")}
      </tbody>
    </table>`;
}
function openExpenseModal(id) {
  const e = id ? DB.expenses.find(x => x.id === Number(id)) : null;
  openModal(`
    <div class="modal-head"><h3>${e ? "تعديل المصروف" : "إضافة مصروف جديد"}</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <form id="expForm">
        <div class="form-group full"><label>نوع المصروف</label><input name="type" required value="${e ? e.type : ""}" placeholder="مثال: صيانة دورية"></div>
        <div class="form-group full"><label>السيارة المرتبطة (اختياري)</label>
          <select name="carId"><option value="">مصروف عام (غير مرتبط بسيارة)</option>${DB.cars.map(c => `<option value="${c.id}" ${e && e.carId === c.id ? "selected" : ""}>${c.brand} ${c.model}</option>`).join("")}</select>
        </div>
        <div class="form-grid">
          <div class="form-group"><label>القيمة</label><input name="amount" type="number" required value="${e ? e.amount : ""}"></div>
          <div class="form-group"><label>التاريخ</label><input name="date" type="date" required value="${e ? e.date : new Date().toISOString().slice(0, 10)}"></div>
        </div>
        <div class="form-group full"><label>ملاحظات</label><textarea name="note">${e ? e.note : ""}</textarea></div>
      </form>
    </div>
    <div class="modal-foot"><button class="btn btn-ghost" onclick="closeModal()">إلغاء</button><button class="btn btn-gold" id="saveExpBtn">${e ? "حفظ التعديلات" : "إضافة المصروف"}</button></div>
  `);
  $("#saveExpBtn").addEventListener("click", () => {
    const form = $("#expForm");
    if (!form.reportValidity()) return;
    const fd = Object.fromEntries(new FormData(form).entries());
    const payload = { type: fd.type, carId: fd.carId ? +fd.carId : null, amount: +fd.amount, date: fd.date, note: fd.note };
    if (e) Object.assign(e, payload); else DB.expenses.unshift({ id: nextId("expense"), ...payload });
    showToast(e ? "تم تحديث المصروف" : "تمت إضافة المصروف بنجاح", "success");
    closeModal();
    renderExpensesTable();
  });
}

/* ================================================================================================
   PAGE: TREASURY
   ================================================================================================ */
function renderTreasury() {
  const totalIn = DB.treasury.filter(t => t.type === "in").reduce((s, t) => s + t.amount, 0);
  const totalOut = DB.treasury.filter(t => t.type === "out").reduce((s, t) => s + t.amount, 0);
  const balance = totalIn - totalOut;
  $("#pageContent").innerHTML = `
    <div class="page-header"><div><h1 class="page-title">الخزينة</h1><p class="page-subtitle">حركة السيولة النقدية بالمعرض</p></div></div>
    <div class="stat-grid">
      ${statCard("fa-sack-dollar", "var(--gold-500)", "var(--gold-100)", money(balance), "الرصيد الحالي", 100)}
      ${statCard("fa-arrow-trend-up", "var(--success-600)", "var(--success-100)", money(totalIn), "إجمالي الإيرادات", 100)}
      ${statCard("fa-arrow-trend-down", "var(--danger-600)", "var(--danger-100)", money(totalOut), "إجمالي المصروفات", (totalOut / totalIn) * 100)}
      ${statCard("fa-hourglass-half", "var(--warning-600)", "var(--warning-100)", money(DB.customers.reduce((s, c) => s + c.due, 0)), "مبالغ متبقية للتحصيل", 60)}
    </div>
    <div class="panel">
      <div class="panel-head"><h3>حركة الخزينة</h3></div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>البيان</th><th>النوع</th><th>القيمة</th><th>التاريخ</th><th>المرجع</th></tr></thead>
          <tbody>${DB.treasury.map(t => `
            <tr><td class="cell-strong">${t.desc}</td>
              <td><span class="badge ${t.type === "in" ? "badge-available" : "badge-maintenance"}">${t.type === "in" ? "إيراد" : "مصروف"}</span></td>
              <td style="color:${t.type === "in" ? "var(--success-600)" : "var(--danger-600)"};font-weight:700;">${t.type === "in" ? "+" : "-"} ${money(t.amount)}</td>
              <td>${fmtDate(t.date)}</td><td>${t.ref}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* ================================================================================================
   PAGE: REPORTS
   ================================================================================================ */
function renderReports() {
  const reports = [
    { icon: "fa-chart-line", color: "info", title: "تقرير المبيعات", desc: "تحليل تفصيلي لعمليات البيع خلال أي فترة زمنية." },
    { icon: "fa-sack-dollar", color: "success", title: "تقرير الأرباح", desc: "صافي الأرباح لكل سيارة ولكل فترة." },
    { icon: "fa-screwdriver-wrench", color: "danger", title: "تقرير المصروفات", desc: "تفصيل كامل لمصروفات الصيانة والتشغيل." },
    { icon: "fa-car-side", color: "info", title: "تقرير السيارات", desc: "حالة المخزون الحالية وتحليل الأعمار التخزينية." },
    { icon: "fa-users", color: "warning", title: "تقرير العملاء", desc: "أداء العملاء والمبالغ المستحقة والمتكررين." },
    { icon: "fa-vault", color: "gold", title: "تقرير الخزينة", desc: "حركة السيولة والرصيد اليومي والشهري." },
  ];
  const colorVars = { info: "var(--info-600)", success: "var(--success-600)", danger: "var(--danger-600)", warning: "var(--warning-600)", gold: "var(--gold-500)" };
  const bgVars = { info: "var(--info-100)", success: "var(--success-100)", danger: "var(--danger-100)", warning: "var(--warning-100)", gold: "var(--gold-100)" };

  $("#pageContent").innerHTML = `
    <div class="page-header"><div><h1 class="page-title">التقارير</h1><p class="page-subtitle">استعرض وصدّر تقارير المعرض التفصيلية</p></div></div>
    <div class="panel"><div class="filter-bar">
      <select class="select-field"><option>هذا الشهر</option><option>الشهر الماضي</option><option>آخر 3 أشهر</option><option>هذا العام</option></select>
      <select class="select-field"><option>كل الفروع</option><option>الفرع الرئيسي</option></select>
      <button class="btn btn-outline btn-sm"><i class="fa-solid fa-filter"></i> تطبيق الفلاتر</button>
    </div></div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);">
      ${reports.map(r => `
        <div class="report-card">
          <div class="r-icon" style="background:${bgVars[r.color]};color:${colorVars[r.color]}"><i class="fa-solid ${r.icon}"></i></div>
          <h4>${r.title}</h4><p>${r.desc}</p>
          <div class="report-actions">
            <button class="btn btn-ghost btn-sm" data-action="report-print"><i class="fa-solid fa-print"></i> طباعة</button>
            <button class="btn btn-ghost btn-sm" data-action="report-pdf"><i class="fa-solid fa-file-pdf"></i> PDF</button>
            <button class="btn btn-ghost btn-sm" data-action="report-excel"><i class="fa-solid fa-file-excel"></i> Excel</button>
          </div>
        </div>`).join("")}
    </div>
  `;
}

/* ================================================================================================
   PAGE: USERS & PERMISSIONS
   ================================================================================================ */
function renderUsers() {
  $("#pageContent").innerHTML = `
    <div class="page-header">
      <div><h1 class="page-title">المستخدمون والصلاحيات</h1><p class="page-subtitle">${DB.users.length} مستخدم — صفحة مخصصة لمدير النظام فقط</p></div>
      <div class="header-actions"><button class="btn btn-gold" id="addUserBtn"><i class="fa-solid fa-user-plus"></i> إضافة مستخدم</button></div>
    </div>
    <div class="panel"><div class="table-scroll" id="usersTableWrap"></div></div>
  `;
  $("#addUserBtn").addEventListener("click", () => showToast("سيتم فتح نموذج إضافة مستخدم — إجراء تجريبي في الـPrototype", "info"));
  renderUsersTable();
}
function renderUsersTable() {
  $("#usersTableWrap").innerHTML = `
    <table class="data-table">
      <thead><tr><th>المستخدم</th><th>اسم الدخول</th><th>الدور</th><th>الحالة</th><th>آخر دخول</th><th>إجراءات</th></tr></thead>
      <tbody>
        ${DB.users.map(u => `
          <tr>
            <td class="cell-thumb"><div class="avatar-circle">${initials(u.name)}</div><span class="cell-strong">${u.name}</span></td>
            <td>${u.username}</td><td>${roleBadge(u.role)}</td>
            <td><span class="badge ${u.status === "active" ? "badge-active" : "badge-expired"}">${u.status === "active" ? "نشط" : "موقوف"}</span></td>
            <td>${u.lastLogin}</td>
            <td><div class="row-actions">
              <button class="icon-btn" title="الصلاحيات" data-action="edit-perms" data-id="${u.id}"><i class="fa-solid fa-shield-halved"></i></button>
              <button class="icon-btn" title="حذف" data-action="delete-user" data-id="${u.id}"><i class="fa-solid fa-trash" style="color:var(--danger-600)"></i></button>
            </div></td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}
const PERM_LABELS = { cars: "السيارات", sales: "المبيعات", customers: "العملاء", expenses: "المصروفات والصيانة", treasury: "الخزينة", reports: "التقارير", users: "المستخدمون" };
function openPermsModal(id) {
  const u = DB.users.find(x => x.id === Number(id));
  openModal(`
    <div class="modal-head"><h3>صلاحيات: ${u.name}</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="modal-body">
      <p style="font-size:12.5px;color:var(--text-500);margin-bottom:14px;">${roleBadge(u.role)} — حدد الأقسام المسموح لهذا المستخدم بالوصول إليها.</p>
      ${Object.entries(PERM_LABELS).map(([key, label]) => `
        <div class="checkbox-row">
          <input type="checkbox" id="perm-${key}" ${u.perms[key] ? "checked" : ""}>
          <label for="perm-${key}">${label}</label>
        </div>`).join("")}
    </div>
    <div class="modal-foot"><button class="btn btn-ghost" onclick="closeModal()">إلغاء</button><button class="btn btn-gold" id="savePermsBtn">حفظ الصلاحيات</button></div>
  `);
  $("#savePermsBtn").addEventListener("click", () => {
    Object.keys(PERM_LABELS).forEach(key => { u.perms[key] = $(`#perm-${key}`).checked; });
    showToast("تم تحديث صلاحيات المستخدم بنجاح", "success");
    closeModal();
  });
}

/* ---------------------------------------------------------------------- */
/*  GLOBAL EVENT DELEGATION (nav + actions across all pages)               */
/* ---------------------------------------------------------------------- */
document.addEventListener("click", e => {
  const navEl = e.target.closest("[data-nav]");
  if (navEl) { navigate(navEl.dataset.nav, { id: navEl.dataset.id }); return; }

  const navItem = e.target.closest(".nav-item");
  if (navItem) { e.preventDefault(); navigate(navItem.dataset.page); return; }

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const { action, id } = actionEl.dataset;

  switch (action) {
    case "edit-car": openCarModal(id); break;
    case "delete-car": askConfirm("سيتم حذف هذه السيارة نهائيًا من المخزون.", () => {
      DB.cars = DB.cars.filter(c => c.id !== Number(id));
      showToast("تم حذف السيارة بنجاح", "success");
      const page = window.location.hash.replace("#", "").split("/")[0];
      if (page === "car-details") navigate("cars"); else render(page || "cars");
    }); break;
    case "reserve-car": openQuickStatusModal(id, "reserved"); break;
    case "sell-car": openQuickStatusModal(id, "sold"); break;

    case "edit-customer": openCustomerModal(id); break;
    case "delete-customer": askConfirm("سيتم حذف هذا العميل نهائيًا.", () => {
      DB.customers = DB.customers.filter(c => c.id !== Number(id));
      showToast("تم حذف العميل بنجاح", "success");
      render("customers");
    }); break;

    case "convert-res": {
      const r = DB.reservations.find(x => x.id === Number(id));
      const car = carById(r.carId);
      askConfirm(`سيتم تحويل الحجز ${r.code} إلى عملية بيع كاملة.`, () => {
        r.status = "converted";
        DB.sales.unshift({ id: nextId("sale"), invoice: "INV-" + (1000 + DB.sales.length + 3), carId: r.carId, customerId: r.customerId, employee: "أحمد الشريف", price: car.salePrice, paid: car.salePrice, date: new Date().toISOString().slice(0, 10), status: "paid" });
        car.status = "sold";
        showToast("تم تحويل الحجز إلى عملية بيع بنجاح", "success");
        renderReservationsTable();
        updateSidebarStat();
      });
      break;
    }

    case "edit-expense": openExpenseModal(id); break;
    case "delete-expense": askConfirm("سيتم حذف هذا المصروف نهائيًا.", () => {
      DB.expenses = DB.expenses.filter(x => x.id !== Number(id));
      showToast("تم حذف المصروف بنجاح", "success");
      renderExpensesTable();
    }); break;

    case "edit-perms": openPermsModal(id); break;
    case "delete-user": askConfirm("سيتم حذف هذا المستخدم نهائيًا من النظام.", () => {
      DB.users = DB.users.filter(x => x.id !== Number(id));
      showToast("تم حذف المستخدم بنجاح", "success");
      renderUsersTable();
    }); break;

    case "report-print": showToast("جاري تجهيز التقرير للطباعة... (إجراء تجريبي)", "info"); break;
    case "report-pdf": showToast("جاري تصدير التقرير كملف PDF... (إجراء تجريبي)", "info"); break;
    case "report-excel": showToast("جاري تصدير التقرير كملف Excel... (إجراء تجريبي)", "info"); break;
  }
});

/* ---------------------------------------------------------------------- */
/*  INIT                                                                     */
/* ---------------------------------------------------------------------- */
(function init() {
  const [page, id] = window.location.hash.replace("#", "").split("/");
  render(page || "dashboard", { id });
})();
