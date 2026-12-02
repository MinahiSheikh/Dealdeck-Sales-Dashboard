document.addEventListener("DOMContentLoaded", () => {
  const toastBanner = document.getElementById("toastBanner");
  let toastTimer = null;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.remove("is-visible");
    }, 2400);
  }

  // ----------------------------------------------
  // FULL CONTENT FOR EVERY SECTION
  // ----------------------------------------------
  const sectionTemplates = {
    Dashboard: `
      <div class="sub-grid-3" style="margin-bottom:20px;">
        <div class="sub-stat-box">
          <span class="sub-stat-label">Live Store Revenue</span>
          <strong class="sub-stat-num">$24.890</strong>
          <span class="trend-pill trend-pill--positive" style="align-self:flex-start;">+8.4% today</span>
        </div>
        <div class="sub-stat-box">
          <span class="sub-stat-label">Active Cart Sessions</span>
          <strong class="sub-stat-num">1.428</strong>
          <span class="trend-pill trend-pill--positive" style="align-self:flex-start;">+4.9% live</span>
        </div>
        <div class="sub-stat-box">
          <span class="sub-stat-label">Return Rate</span>
          <strong class="sub-stat-num">1.84%</strong>
          <span class="trend-pill trend-pill--negative" style="align-self:flex-start;">-0.3% vs avg</span>
        </div>
      </div>
      <div class="sub-grid-2">
        <div class="panel-card">
          <h2 class="panel-title">Recent Store Activity</h2>
          <p class="panel-subtitle">Real-time events across all channels</p>
          <div class="data-table-wrap">
            <table class="clean-table">
              <thead>
                <tr><th>Event</th><th>Channel</th><th>Value</th><th>Time</th></tr>
              </thead>
              <tbody>
                <tr><td>New Wholesale Order</td><td>Web Store</td><td>$4.820</td><td>4m ago</td></tr>
                <tr><td>Pro Plan Upgrade</td><td>Dashboard</td><td>$30</td><td>19m ago</td></tr>
                <tr><td>Flash Restock Alert</td><td>Warehouse</td><td>240 units</td><td>1h ago</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="panel-card">
          <h2 class="panel-title">Quick Target Progress</h2>
          <p class="panel-subtitle">Monthly store performance goals</p>
          <div style="display:flex;flex-direction:column;gap:14px;margin-top:14px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:600;margin-bottom:6px;">
                <span>Monthly Revenue Target</span><span>86%</span>
              </div>
              <div style="height:8px;border-radius:999px;background:#EEF1FF;overflow:hidden;">
                <div style="width:86%;height:100%;background:#3751FF;border-radius:999px;"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:600;margin-bottom:6px;">
                <span>Order Fulfillment SLA</span><span>95%</span>
              </div>
              <div style="height:8px;border-radius:999px;background:#DCFCE7;overflow:hidden;">
                <div style="width:95%;height:100%;background:#16A34A;border-radius:999px;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    Products: `
      <div class="panel-card">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Products Inventory &amp; Sales</h2>
            <p class="panel-subtitle">Manage catalog items, stock levels, and category growth</p>
          </div>
          <button type="button" class="primary-action-btn" id="addDemoProductBtn">+ Add Sample Item</button>
        </div>
        <div class="data-table-wrap">
          <table class="clean-table" id="productsTable">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Sold</th><th>Revenue</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Studio Wireless Headset</strong></td><td>Electronic</td><td>2.487</td><td>$184.038</td><td><span class="status-badge status-badge--paid">In Stock</span></td></tr>
              <tr><td><strong>Arcade Pro Controller</strong></td><td>Games</td><td>1.828</td><td>$109.680</td><td><span class="status-badge status-badge--paid">In Stock</span></td></tr>
              <tr><td><strong>Nordic Lounge Chair</strong></td><td>Furniture</td><td>1.463</td><td>$219.450</td><td><span class="status-badge status-badge--pending">Low Stock</span></td></tr>
              <tr><td><strong>Minimal Desk Lamp</strong></td><td>Furniture</td><td>984</td><td>$68.880</td><td><span class="status-badge status-badge--paid">In Stock</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,

    Consumer: `
      <div class="sub-grid-3" style="margin-bottom:20px;">
        <div class="sub-stat-box">
          <span class="sub-stat-label">Total Consumers</span>
          <strong class="sub-stat-num">14.987</strong>
          <span class="trend-pill trend-pill--positive" style="align-self:flex-start;">+6.2%</span>
        </div>
        <div class="sub-stat-box">
          <span class="sub-stat-label">Repeat Buyers</span>
          <strong class="sub-stat-num">41.8%</strong>
          <span class="trend-pill trend-pill--positive" style="align-self:flex-start;">+3.1%</span>
        </div>
        <div class="sub-stat-box">
          <span class="sub-stat-label">Avg Order Value</span>
          <strong class="sub-stat-num">$176.40</strong>
          <span class="trend-pill trend-pill--positive" style="align-self:flex-start;">+2.7%</span>
        </div>
      </div>
      <div class="panel-card">
        <h2 class="panel-title">Top Consumer Segments</h2>
        <p class="panel-subtitle">Breakdown by region and engagement tier</p>
        <div class="data-table-wrap">
          <table class="clean-table">
            <thead>
              <tr><th>Segment</th><th>Region</th><th>Customers</th><th>Spend Share</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Enterprise Buyers</strong></td><td>United States</td><td>2.417</td><td>38%</td></tr>
              <tr><td><strong>Design Studios</strong></td><td>Germany</td><td>2.281</td><td>29%</td></tr>
              <tr><td><strong>Lifestyle Shoppers</strong></td><td>Australia</td><td>812</td><td>19%</td></tr>
              <tr><td><strong>Boutique Partners</strong></td><td>France</td><td>287</td><td>14%</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,

    Transactions: `
      <div class="panel-card">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Recent Transactions</h2>
            <p class="panel-subtitle">Settlement history and payment verification</p>
          </div>
          <button type="button" class="primary-action-btn" id="exportTxBtn">Export CSV</button>
        </div>
        <div class="data-table-wrap">
          <table class="clean-table">
            <thead>
              <tr><th>TX ID</th><th>Customer</th><th>Method</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>#TX-9084</td><td>Liam Vance</td><td>Card •••• 4821</td><td>$1.290</td><td><span class="status-badge status-badge--paid">Completed</span></td></tr>
              <tr><td>#TX-9083</td><td>Elena Rostova</td><td>Wire Transfer</td><td>$4.650</td><td><span class="status-badge status-badge--paid">Completed</span></td></tr>
              <tr><td>#TX-9082</td><td>Noah Sterling</td><td>Card •••• 1190</td><td>$640</td><td><span class="status-badge status-badge--pending">Processing</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,

    Invoices: `
      <div class="panel-card">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Invoices &amp; Billing</h2>
            <p class="panel-subtitle">Monthly statements and downloadable receipts</p>
          </div>
        </div>
        <div class="data-table-wrap">
          <table class="clean-table">
            <thead>
              <tr><th>Invoice #</th><th>Issued Date</th><th>Account</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>INV-2023-121</strong></td><td>Dec 15, 2023</td><td>Ferra Alexandra</td><td>$12.480</td><td><span class="status-badge status-badge--paid">Paid</span></td></tr>
              <tr><td><strong>INV-2023-120</strong></td><td>Dec 01, 2023</td><td>Ferra Alexandra</td><td>$9.820</td><td><span class="status-badge status-badge--paid">Paid</span></td></tr>
              <tr><td><strong>INV-2023-119</strong></td><td>Nov 18, 2023</td><td>Ferra Alexandra</td><td>$3.150</td><td><span class="status-badge status-badge--pending">Due Soon</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,

    Settings: `
      <div class="sub-grid-2">
        <div class="panel-card">
          <h2 class="panel-title">Store Profile Settings</h2>
          <p class="panel-subtitle">Update admin account details and currency display</p>
          <form class="sub-form" id="settingsForm">
            <input type="text" value="Ferra Alexandra" aria-label="Admin Name" required />
            <input type="text" value="Admin store" aria-label="Role Title" required />
            <select aria-label="Display Currency">
              <option value="USD" selected>USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
            <button type="submit" class="primary-action-btn">Save Changes</button>
          </form>
        </div>
        <div class="panel-card">
          <h2 class="panel-title">Alert Preferences</h2>
          <p class="panel-subtitle">Control reporting notifications</p>
          <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;font-size:0.84rem;">
            <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
              <input type="checkbox" checked /> Daily Sales Report summary
            </label>
            <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
              <input type="checkbox" checked /> Low stock alerts on products
            </label>
            <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
              <input type="checkbox" /> Weekly regional growth digest
            </label>
          </div>
        </div>
      </div>
    `,

    Feedback: `
      <div class="panel-card" style="max-width:640px;">
        <h2 class="panel-title">Send Store Feedback</h2>
        <p class="panel-subtitle">Share feature requests or report dashboard issues</p>
        <form class="sub-form" id="feedbackForm">
          <input type="text" id="fbSubject" placeholder="Topic (e.g. Custom date export)" required />
          <textarea id="fbMessage" rows="4" placeholder="Write your feedback..." required></textarea>
          <button type="submit" class="primary-action-btn">Submit Feedback</button>
        </form>
      </div>
    `,

    Help: `
      <div class="sub-grid-2">
        <div class="panel-card">
          <h2 class="panel-title">Help Center &amp; Guides</h2>
          <p class="panel-subtitle">Common questions about DealDeck analytics</p>
          <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;font-size:0.82rem;color:#5E6478;">
            <div><strong>How are Customer Habbits calculated?</strong><br />Click any month column to inspect seen vs. sold product counts.</div>
            <div><strong>How do I filter KPI cards?</strong><br />Click the search icon in the top bar and type any metric keyword.</div>
          </div>
        </div>
        <div class="panel-card">
          <h2 class="panel-title">Need Direct Support?</h2>
          <p class="panel-subtitle">Our analytics team responds within 2 hours</p>
          <p style="font-size:0.82rem;color:#5E6478;margin:12px 0 16px;">Status: All reporting pipelines operational (99.98% uptime).</p>
          <button type="button" class="primary-action-btn" id="helpPingBtn">Ping Support Desk</button>
        </div>
      </div>
    `
  };

  // ----------------------------------------------
  // VIEW SWITCHING LOGIC
  // ----------------------------------------------
  const salesReportView = document.getElementById("view-Sales-Report");
  const dynamicView = document.getElementById("view-Dynamic-Section");
  const pageTitle = document.getElementById("pageTitle");

  function switchSection(viewName) {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === viewName);
    });

    if (pageTitle) pageTitle.textContent = viewName;

    if (viewName === "Sales Report") {
      if (dynamicView) {
        dynamicView.classList.remove("is-active");
        dynamicView.innerHTML = "";
      }
      if (salesReportView) {
        salesReportView.classList.add("is-active");
      }
      return;
    }

    if (salesReportView) {
      salesReportView.classList.remove("is-active");
    }

    if (dynamicView) {
      dynamicView.innerHTML = sectionTemplates[viewName] || `
        <div class="panel-card">
          <h2 class="panel-title">${viewName}</h2>
          <p class="panel-subtitle">Section content loaded.</p>
        </div>
      `;
      dynamicView.classList.add("is-active");
      bindDynamicSectionEvents(viewName);
    }
  }

  function bindDynamicSectionEvents(viewName) {
    const settingsForm = document.getElementById("settingsForm");
    if (settingsForm) {
      settingsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Store settings saved!");
      });
    }

    const feedbackForm = document.getElementById("feedbackForm");
    if (feedbackForm) {
      feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault();
        feedbackForm.reset();
        showToast("Feedback submitted. Thank you!");
      });
    }

    const addDemoProductBtn = document.getElementById("addDemoProductBtn");
    const productsTableBody = document.querySelector("#productsTable tbody");
    if (addDemoProductBtn && productsTableBody) {
      addDemoProductBtn.addEventListener("click", () => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>Ultra Smart Watch</strong></td>
          <td>Electronic</td>
          <td>612</td>
          <td>$91.800</td>
          <td><span class="status-badge status-badge--paid">In Stock</span></td>
        `;
        productsTableBody.appendChild(tr);
        showToast("Added Ultra Smart Watch to catalog");
      });
    }

    const exportTxBtn = document.getElementById("exportTxBtn");
    if (exportTxBtn) {
      exportTxBtn.addEventListener("click", () => showToast("Transactions CSV exported!"));
    }

    const helpPingBtn = document.getElementById("helpPingBtn");
    if (helpPingBtn) {
      helpPingBtn.addEventListener("click", () => showToast("Support ticket created!"));
    }

    if (viewName === "Consumer") {
      showToast("Showing Consumer insights");
    }
  }

  // ----------------------------------------------
  // MOBILE SIDEBAR & NAV BINDINGS
  // ----------------------------------------------
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const mobileMenuTrigger = document.getElementById("mobileMenuTrigger");
  const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");

  function openSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.add("is-open");
    sidebarOverlay.classList.add("is-visible");
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.remove("is-open");
    sidebarOverlay.classList.remove("is-visible");
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute("aria-expanded", "false");
  }

  if (mobileMenuTrigger) mobileMenuTrigger.addEventListener("click", openSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebar);

  document.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      const targetView = el.getAttribute("data-view") || "Sales Report";
      switchSection(targetView);
      closeSidebar();
    });
  });

  // ----------------------------------------------
  // TOPBAR SEARCH & NOTIFICATIONS
  // ----------------------------------------------
  const searchBox = document.getElementById("searchBox");
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchInput = document.getElementById("dashboardSearchInput");
  const kpiCards = document.querySelectorAll(".kpi-card");

  if (searchToggleBtn && searchBox && searchInput) {
    searchToggleBtn.addEventListener("click", () => {
      const opened = searchBox.classList.toggle("is-open");
      if (opened) {
        searchInput.focus();
      } else {
        searchInput.value = "";
        kpiCards.forEach((c) => c.classList.remove("is-filtered-out"));
      }
    });

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      kpiCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.classList.toggle("is-filtered-out", q.length > 0 && !text.includes(q));
      });
    });
  }

  const notifBtn = document.getElementById("notifBtn");
  const notifPopover = document.getElementById("notifPopover");
  const clearNotifBtn = document.getElementById("clearNotifBtn");
  const notifDot = document.querySelector(".notif-dot");

  if (notifBtn && notifPopover) {
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      notifPopover.classList.toggle("is-open");
    });

    document.addEventListener("click", (e) => {
      if (!notifPopover.contains(e.target) && e.target !== notifBtn) {
        notifPopover.classList.remove("is-open");
      }
    });
  }

  if (clearNotifBtn && notifDot) {
    clearNotifBtn.addEventListener("click", () => {
      notifDot.classList.add("is-hidden");
      showToast("All notifications marked as read");
    });
  }

  // ----------------------------------------------
  // KPI NUMBER COUNTER ANIMATION
  // ----------------------------------------------
  function formatDotNumber(num) {
    return Math.round(num)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function animateKpiValue(el) {
    const target = Number(el.dataset.target || 0);
    const format = el.dataset.format || "dot-number";
    const duration = 950;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const formatted = formatDotNumber(target * eased);
      el.textContent = format === "currency" ? `$${formatted}` : formatted;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  document.querySelectorAll(".kpi-value[data-target]").forEach(animateKpiValue);

  // ----------------------------------------------
  // CUSTOMER HABBITS INTERACTIVE BAR CHART
  // ----------------------------------------------
  const habitsDatasets = {
    year: [
      { month: "Jan", seen: 29, sales: 46, seenCount: "29.410", salesCount: "34.120" },
      { month: "Feb", seen: 54, sales: 37, seenCount: "41.290", salesCount: "28.640" },
      { month: "Mar", seen: 30, sales: 18, seenCount: "24.810", salesCount: "16.490" },
      { month: "Apr", seen: 52, sales: 41, seenCount: "43.787", salesCount: "39.784" },
      { month: "May", seen: 32, sales: 17, seenCount: "26.540", salesCount: "15.920" },
      { month: "Jun", seen: 46, sales: 34, seenCount: "38.210", salesCount: "29.450" },
      { month: "Jul", seen: 31, sales: 18, seenCount: "25.980", salesCount: "17.110" }
    ],
    quarter: [
      { month: "Jan", seen: 36, sales: 42, seenCount: "32.100", salesCount: "31.800" },
      { month: "Feb", seen: 48, sales: 44, seenCount: "39.500", salesCount: "35.420" },
      { month: "Mar", seen: 41, sales: 29, seenCount: "34.720", salesCount: "24.610" },
      { month: "Apr", seen: 58, sales: 49, seenCount: "48.920", salesCount: "42.310" },
      { month: "May", seen: 39, sales: 28, seenCount: "33.140", salesCount: "23.900" },
      { month: "Jun", seen: 51, sales: 43, seenCount: "42.680", salesCount: "36.740" },
      { month: "Jul", seen: 44, sales: 35, seenCount: "37.290", salesCount: "30.150" }
    ],
    month: [
      { month: "W1", seen: 26, sales: 31, seenCount: "18.420", salesCount: "21.300" },
      { month: "W2", seen: 42, sales: 35, seenCount: "31.190", salesCount: "26.840" },
      { month: "W3", seen: 34, sales: 24, seenCount: "25.430", salesCount: "19.220" },
      { month: "W4", seen: 55, sales: 46, seenCount: "45.610", salesCount: "40.120" },
      { month: "W5", seen: 38, sales: 29, seenCount: "28.940", salesCount: "22.680" },
      { month: "W6", seen: 47, sales: 39, seenCount: "36.820", salesCount: "31.540" },
      { month: "W7", seen: 33, sales: 27, seenCount: "24.710", salesCount: "20.890" }
    ]
  };

  const monthColumnsEl = document.getElementById("monthColumns");
  const habitsTooltip = document.getElementById("habitsTooltip");
  const ttSeenVal = document.getElementById("ttSeenVal");
  const ttSalesVal = document.getElementById("ttSalesVal");
  const habitsPeriodSelect = document.getElementById("habitsPeriodSelect");
  let activeMonthIndex = 3;
  let showSeenSeries = true;
  let showSalesSeries = true;

  function renderHabitsChart(periodKey = "year") {
    if (!monthColumnsEl) return;
    const rows = habitsDatasets[periodKey] || habitsDatasets.year;
    monthColumnsEl.innerHTML = "";

    rows.forEach((row, index) => {
      const col = document.createElement("div");
      col.className = `month-col${index === activeMonthIndex ? " is-active" : ""}`;
      col.setAttribute("role", "button");
      col.setAttribute("tabindex", "0");
      col.setAttribute("aria-label", `${row.month}: Seen ${row.seenCount}, Sales ${row.salesCount}`);

      const pair = document.createElement("div");
      pair.className = "bar-pair";

      const seenBar = document.createElement("span");
      seenBar.className = `bar-pill bar-pill--seen${showSeenSeries ? "" : " is-hidden"}`;
      seenBar.style.height = "6%";

      const salesBar = document.createElement("span");
      salesBar.className = `bar-pill bar-pill--sales${showSalesSeries ? "" : " is-hidden"}`;
      salesBar.style.height = "6%";

      pair.appendChild(seenBar);
      pair.appendChild(salesBar);

      const label = document.createElement("span");
      label.className = "month-label";
      label.textContent = row.month;

      col.appendChild(pair);
      col.appendChild(label);
      monthColumnsEl.appendChild(col);

      requestAnimationFrame(() => {
        setTimeout(() => {
          seenBar.style.height = `${Math.min(100, row.seen * 1.55)}%`;
          salesBar.style.height = `${Math.min(100, row.sales * 1.55)}%`;
        }, index * 45);
      });

      const selectCol = () => {
        activeMonthIndex = index;
        document.querySelectorAll(".month-col").forEach((c, i) => {
          c.classList.toggle("is-active", i === index);
        });
        if (ttSeenVal) ttSeenVal.textContent = row.seenCount;
        if (ttSalesVal) ttSalesVal.textContent = row.salesCount;
        if (habitsTooltip) {
          const pct = ((index + 0.5) / rows.length) * 100;
          habitsTooltip.style.left = `${Math.max(24, Math.min(78, pct))}%`;
        }
      };

      col.addEventListener("click", selectCol);
      col.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCol();
        }
      });
    });

    const activeData = rows[activeMonthIndex] || rows[3];
    if (ttSeenVal) ttSeenVal.textContent = activeData.seenCount;
    if (ttSalesVal) ttSalesVal.textContent = activeData.salesCount;
  }

  renderHabitsChart("year");

  if (habitsPeriodSelect) {
    habitsPeriodSelect.addEventListener("change", (e) => renderHabitsChart(e.target.value));
  }

  document.querySelectorAll(".legend-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const series = btn.getAttribute("data-series");
      btn.classList.toggle("is-active");
      if (series === "seen") showSeenSeries = btn.classList.contains("is-active");
      if (series === "sales") showSalesSeries = btn.classList.contains("is-active");

      document.querySelectorAll(".bar-pill--seen").forEach((b) => {
        b.classList.toggle("is-hidden", !showSeenSeries);
      });
      document.querySelectorAll(".bar-pill--sales").forEach((b) => {
        b.classList.toggle("is-hidden", !showSalesSeries);
      });
    });
  });

  // ----------------------------------------------
  // PRODUCT STATISTIC RADIAL RINGS
  // ----------------------------------------------
  const productDatasets = {
    today: {
      total: "9.829",
      badge: "+5.34%",
      electronic: { val: "2.487", badge: "+1.8%", pct: 0.72 },
      games: { val: "1.828", badge: "+2.3%", pct: 0.62 },
      furniture: { val: "1.463", badge: "-1.04%", pct: 0.48 }
    },
    week: {
      total: "42.610",
      badge: "+8.12%",
      electronic: { val: "14.920", badge: "+4.2%", pct: 0.82 },
      games: { val: "11.340", badge: "+3.9%", pct: 0.7 },
      furniture: { val: "8.450", badge: "+1.1%", pct: 0.56 }
    },
    month: {
      total: "168.490",
      badge: "+14.6%",
      electronic: { val: "64.210", badge: "+9.4%", pct: 0.88 },
      games: { val: "48.900", badge: "+6.7%", pct: 0.76 },
      furniture: { val: "31.280", badge: "+2.4%", pct: 0.63 }
    }
  };

  function updateProductRings(periodKey = "today") {
    const data = productDatasets[periodKey] || productDatasets.today;
    const ringElectronic = document.getElementById("ringElectronic");
    const ringGames = document.getElementById("ringGames");
    const ringFurniture = document.getElementById("ringFurniture");

    if (ringElectronic) ringElectronic.style.strokeDashoffset = String(465 * (1 - data.electronic.pct));
    if (ringGames) ringGames.style.strokeDashoffset = String(358 * (1 - data.games.pct));
    if (ringFurniture) ringFurniture.style.strokeDashoffset = String(251 * (1 - data.furniture.pct));

    const elTotal = document.getElementById("productTotalCount");
    const elBadge = document.getElementById("productTotalBadge");
    if (elTotal) elTotal.textContent = data.total;
    if (elBadge) elBadge.textContent = data.badge;

    const valE = document.getElementById("valElectronic");
    const valG = document.getElementById("valGames");
    const valF = document.getElementById("valFurniture");
    if (valE) valE.textContent = data.electronic.val;
    if (valG) valG.textContent = data.games.val;
    if (valF) valF.textContent = data.furniture.val;

    const bE = document.getElementById("badgeElectronic");
    const bG = document.getElementById("badgeGames");
    const bF = document.getElementById("badgeFurniture");
    if (bE) bE.textContent = data.electronic.badge;
    if (bG) bG.textContent = data.games.badge;
    if (bF) {
      bF.textContent = data.furniture.badge;
      const isNeg = data.furniture.badge.startsWith("-");
      bF.className = `trend-pill ${isNeg ? "trend-pill--negative" : "trend-pill--positive"}`;
    }
  }

  setTimeout(() => updateProductRings("today"), 180);

  const productPeriodSelect = document.getElementById("productPeriodSelect");
  if (productPeriodSelect) {
    productPeriodSelect.addEventListener("change", (e) => updateProductRings(e.target.value));
  }

  document.querySelectorAll(".category-row").forEach((row) => {
    row.addEventListener("click", () => {
      const cat = row.querySelector(".cat-name")?.textContent || "Category";
      const val = row.querySelector(".cat-val")?.textContent || "";
      showToast(`${cat}: ${val} units sold`);
    });
  });

  // ----------------------------------------------
  // CUSTOMER GROWTH BUBBLES & COUNTRY SYNC
  // ----------------------------------------------
  const growthDatasets = {
    today: { us: "2.417", de: "2.281", au: "812", fr: "287" },
    week: { us: "9.840", de: "8.120", au: "3.490", fr: "1.920" },
    year: { us: "48.920", de: "41.310", au: "19.840", fr: "12.650" }
  };

  const growthPeriodSelect = document.getElementById("growthPeriodSelect");
  if (growthPeriodSelect) {
    growthPeriodSelect.addEventListener("change", (e) => {
      const d = growthDatasets[e.target.value] || growthDatasets.today;
      const bUS = document.getElementById("bubbleUS");
      const bDE = document.getElementById("bubbleDE");
      const bAU = document.getElementById("bubbleAU");
      const bFR = document.getElementById("bubbleFR");
      if (bUS) bUS.textContent = d.us;
      if (bDE) bDE.textContent = d.de;
      if (bAU) bAU.textContent = d.au;
      if (bFR) bFR.textContent = d.fr;
    });
  }

  function selectCountry(countryName) {
    document.querySelectorAll(".bubble").forEach((b) => {
      b.classList.toggle("is-selected", b.getAttribute("data-country") === countryName);
    });
    document.querySelectorAll(".country-row").forEach((r) => {
      r.classList.toggle("is-selected", r.getAttribute("data-country") === countryName);
    });
  }

  document.querySelectorAll(".bubble, .country-row").forEach((el) => {
    el.addEventListener("click", () => selectCountry(el.getAttribute("data-country") || "United States"));
  });

  // ----------------------------------------------
  // UPGRADE PRO MODAL
  // ----------------------------------------------
  const upgradeModal = document.getElementById("upgradeModal");
  const openUpgradeModal = document.getElementById("openUpgradeModal");
  const closeUpgradeModal = document.getElementById("closeUpgradeModal");
  const confirmUpgradeBtn = document.getElementById("confirmUpgradeBtn");

  function toggleUpgradeModal(open) {
    if (!upgradeModal) return;
    upgradeModal.classList.toggle("is-open", open);
    upgradeModal.setAttribute("aria-hidden", String(!open));
  }

  if (openUpgradeModal) openUpgradeModal.addEventListener("click", () => toggleUpgradeModal(true));
  if (closeUpgradeModal) closeUpgradeModal.addEventListener("click", () => toggleUpgradeModal(false));
  if (upgradeModal) {
    upgradeModal.addEventListener("click", (e) => {
      if (e.target === upgradeModal) toggleUpgradeModal(false);
    });
  }
  if (confirmUpgradeBtn) {
    confirmUpgradeBtn.addEventListener("click", () => {
      toggleUpgradeModal(false);
      showToast("DealDeck Pro activated!");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleUpgradeModal(false);
      closeSidebar();
      if (notifPopover) notifPopover.classList.remove("is-open");
    }
  });
});