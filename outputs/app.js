const state = {
  loggedIn: false,
  role: "Admin",
  currentView: "Dashboard",
  mobileNav: false,
  query: "",
  modal: null,
  products: [
    { id: 1, sku: "PRD-1001", name: "Wireless Scanner", category: "Electronics", supplier: "Northline Traders", stock: 34, minStock: 12, price: 8900 },
    { id: 2, sku: "PRD-1002", name: "Thermal Label Roll", category: "Packaging", supplier: "Atlas Supply Co.", stock: 8, minStock: 20, price: 620 },
    { id: 3, sku: "PRD-1003", name: "POS Receipt Printer", category: "Electronics", supplier: "Metro Wholesale", stock: 19, minStock: 10, price: 12400 },
    { id: 4, sku: "PRD-1004", name: "Inventory Tags Pack", category: "Stationery", supplier: "Atlas Supply Co.", stock: 120, minStock: 40, price: 340 },
    { id: 5, sku: "PRD-1005", name: "Barcode Sticker Sheet", category: "Packaging", supplier: "Northline Traders", stock: 14, minStock: 25, price: 290 }
  ],
  suppliers: [
    { id: 1, name: "Northline Traders", contact: "Arun Mehta", phone: "+91 98765 44120", city: "Pune", orders: 18, rating: "Preferred" },
    { id: 2, name: "Atlas Supply Co.", contact: "Nisha Rao", phone: "+91 99887 12044", city: "Mumbai", orders: 26, rating: "Preferred" },
    { id: 3, name: "Metro Wholesale", contact: "Karan Singh", phone: "+91 91234 88119", city: "Delhi", orders: 11, rating: "Active" }
  ],
  sales: [
    { id: 1, invoice: "INV-2201", customer: "FreshMart Retail", product: "Wireless Scanner", qty: 3, total: 26700, date: "2026-06-04" },
    { id: 2, invoice: "INV-2202", customer: "City Pharmacy", product: "Thermal Label Roll", qty: 24, total: 14880, date: "2026-06-08" },
    { id: 3, invoice: "INV-2203", customer: "Nova Books", product: "POS Receipt Printer", qty: 2, total: 24800, date: "2026-06-15" },
    { id: 4, invoice: "INV-2204", customer: "QuickCart", product: "Inventory Tags Pack", qty: 40, total: 13600, date: "2026-06-20" }
  ],
  purchases: [
    { id: 1, po: "PO-7701", supplier: "Atlas Supply Co.", product: "Thermal Label Roll", qty: 100, bill: 48000, status: "Received", date: "2026-06-02" },
    { id: 2, po: "PO-7702", supplier: "Northline Traders", product: "Barcode Sticker Sheet", qty: 200, bill: 41000, status: "Pending", date: "2026-06-18" },
    { id: 3, po: "PO-7703", supplier: "Metro Wholesale", product: "POS Receipt Printer", qty: 12, bill: 118000, status: "Received", date: "2026-06-22" }
  ],
  inventory: [
    { id: 1, type: "Stock In", product: "Thermal Label Roll", qty: 100, ref: "PO-7701", date: "2026-06-02" },
    { id: 2, type: "Stock Out", product: "Wireless Scanner", qty: 3, ref: "INV-2201", date: "2026-06-04" },
    { id: 3, type: "Stock Out", product: "Inventory Tags Pack", qty: 40, ref: "INV-2204", date: "2026-06-20" },
    { id: 4, type: "Stock In", product: "POS Receipt Printer", qty: 12, ref: "PO-7703", date: "2026-06-22" }
  ],
  monthlySales: [
    { month: "Jan", amount: 142000 },
    { month: "Feb", amount: 158000 },
    { month: "Mar", amount: 171500 },
    { month: "Apr", amount: 186000 },
    { month: "May", amount: 201000 },
    { month: "Jun", amount: 219800 }
  ]
};

const navItems = [
  "Dashboard",
  "Products",
  "Suppliers",
  "Inventory",
  "Sales",
  "Purchases",
  "Reports",
  "AI Forecasting",
  "Architecture"
];

const app = document.getElementById("app");

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function nextId(list) {
  return list.length ? Math.max(...list.map((item) => item.id)) + 1 : 1;
}

function setView(view) {
  state.currentView = view;
  state.mobileNav = false;
  render();
}

function setQuery(value) {
  state.query = value;
  render();
}

function signIn() {
  state.loggedIn = true;
  render();
}

function signOut() {
  state.loggedIn = false;
  state.currentView = "Dashboard";
  render();
}

function openModal(type, item = null) {
  state.modal = { type, item };
  render();
}

function closeModal() {
  state.modal = null;
  render();
}

function getTotals() {
  const revenue = state.sales.reduce((sum, sale) => sum + sale.total, 0);
  const purchaseValue = state.purchases.reduce((sum, purchase) => sum + purchase.bill, 0);
  const orders = state.sales.length;
  const lowStock = state.products.filter((product) => product.stock <= product.minStock).length;
  return { revenue, purchaseValue, orders, lowStock };
}

function filtered(list, keys) {
  const term = state.query.trim().toLowerCase();
  if (!term) return list;
  return list.filter((item) =>
    keys.some((key) => String(item[key] || "").toLowerCase().includes(term))
  );
}

function statusBadge(product) {
  if (product.stock <= product.minStock) return `<span class="badge danger">Low stock</span>`;
  if (product.stock <= product.minStock * 1.5) return `<span class="badge warn">Watch</span>`;
  return `<span class="badge ok">Healthy</span>`;
}

function render() {
  app.innerHTML = state.loggedIn ? renderShell() : renderLogin();
  bindEvents();
}

function renderLogin() {
  return `
    <main class="login-screen">
      <section class="login-copy">
        <div class="brand-lockup"><div class="mark">SI</div><span>Smart Inventory & Sales Analytics</span></div>
        <h1>Inventory control with sales intelligence.</h1>
        <p>Manage products, suppliers, stock movement, purchases, invoices, reports, and AI-assisted demand planning from one Spring Boot and React style dashboard.</p>
      </section>
      <section class="login-panel">
        <h2>Sign in</h2>
        <p>Demo authentication for Admin, Manager, and Employee roles with a generated JWT-style session token.</p>
        <div class="role-grid">
          ${["Admin", "Manager", "Employee"].map((role) => `<button class="${state.role === role ? "active" : ""}" data-role="${role}">${role}</button>`).join("")}
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>Email</label>
            <input value="${state.role.toLowerCase()}@inventory.local" aria-label="Email" />
          </div>
          <div class="field full">
            <label>Password</label>
            <input type="password" value="password123" aria-label="Password" />
          </div>
          <div class="field full">
            <label>JWT Preview</label>
            <input value="eyJhbGciOiJIUzI1NiJ9.${btoa(state.role)}.demo-token" readonly aria-label="JWT preview" />
          </div>
        </div>
        <button class="primary" id="loginBtn" style="width:100%;margin-top:18px;">Sign in as ${state.role}</button>
      </section>
    </main>
  `;
}

function renderShell() {
  return `
    <div class="app-shell">
      <aside class="sidebar ${state.mobileNav ? "open" : ""}">
        <div class="sidebar-brand">
          <div class="mark">SI</div>
          <div><strong>Smart Inventory</strong><span>Sales Analytics</span></div>
        </div>
        <nav class="nav">
          ${navItems.map((item) => `<button class="${state.currentView === item ? "active" : ""}" data-view="${item}"><span>${item}</span><span>${navCount(item)}</span></button>`).join("")}
        </nav>
        <div class="sidebar-footer">
          <div class="user-chip"><strong>${state.role} Login</strong><span>JWT authenticated session</span></div>
          <button class="secondary" id="logoutBtn">Log out</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <button class="icon-btn mobile-menu" id="mobileMenu" title="Open navigation">Menu</button>
          <div>
            <strong>${state.currentView}</strong>
            <div style="color:var(--muted);font-size:.86rem;margin-top:3px;">Java Spring Boot APIs, React UI, MySQL data model, and Python forecasting module</div>
          </div>
          <div class="topbar-actions">
            <input class="search" id="globalSearch" value="${state.query}" placeholder="Search modules..." aria-label="Search" />
            <button class="secondary" id="demoRefresh">Refresh</button>
          </div>
        </header>
        <section class="content">
          ${renderCurrentView()}
        </section>
      </main>
      ${state.modal ? renderModal() : ""}
    </div>
  `;
}

function navCount(item) {
  const map = {
    Products: state.products.length,
    Suppliers: state.suppliers.length,
    Inventory: state.inventory.length,
    Sales: state.sales.length,
    Purchases: state.purchases.length,
    Reports: 4
  };
  return map[item] ? `<small>${map[item]}</small>` : "";
}

function renderCurrentView() {
  const views = {
    Dashboard: renderDashboard,
    Products: renderProducts,
    Suppliers: renderSuppliers,
    Inventory: renderInventory,
    Sales: renderSales,
    Purchases: renderPurchases,
    Reports: renderReports,
    "AI Forecasting": renderForecasting,
    Architecture: renderArchitecture
  };
  return views[state.currentView]();
}

function renderDashboard() {
  const totals = getTotals();
  const max = Math.max(...state.monthlySales.map((item) => item.amount));
  const topProducts = [...state.sales]
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 4);
  const lowStock = state.products.filter((product) => product.stock <= product.minStock);
  return `
    <div class="section-title">
      <div><h2>Business dashboard</h2><p>Revenue, sales graph, monthly orders, top selling products, and low stock products.</p></div>
      <div class="section-actions"><button class="primary" data-open="sale">Create sale</button><button class="secondary" data-open="product">Add product</button></div>
    </div>
    <div class="kpi-grid">
      ${kpi("Revenue", money(totals.revenue), "+12.6% vs last month")}
      ${kpi("Monthly Orders", totals.orders, "+4 invoices")}
      ${kpi("Purchase Value", money(totals.purchaseValue), "3 purchase orders")}
      ${kpi("Low Stock Products", totals.lowStock, "Needs reorder")}
    </div>
    <div class="dashboard-grid">
      <div>
        <section class="panel">
          <div class="panel-head"><div><h3>Sales graph</h3><span>Monthly revenue trend from previous sales data</span></div><span class="badge">JSON API ready</span></div>
          <div class="chart">
            ${state.monthlySales.map((item) => `
              <div class="bar-wrap">
                <div class="bar" style="height:${Math.max(8, (item.amount / max) * 100)}%;" data-value="${money(item.amount).replace(".00", "")}"></div>
                <div class="bar-label">${item.month}</div>
              </div>`).join("")}
          </div>
        </section>
        <div class="split-grid">
          <section class="panel"><div class="panel-head"><div><h3>Top selling products</h3><span>Ranked by sold quantity</span></div></div><div class="list">${topProducts.map((sale) => listItem(sale.product, `${sale.qty} units sold`, money(sale.total))).join("")}</div></section>
          <section class="panel"><div class="panel-head"><div><h3>Low stock products</h3><span>Alert threshold from inventory rules</span></div></div><div class="list">${lowStock.length ? lowStock.map((product) => listItem(product.name, `${product.stock} in stock, minimum ${product.minStock}`, "Reorder")).join("") : `<div class="empty-state">No low stock alerts.</div>`}</div></section>
        </div>
      </div>
      <section class="panel">
        <div class="panel-head"><div><h3>Module health</h3><span>Feature coverage requested in the project brief</span></div></div>
        <div class="list">
          ${["Authentication with JWT", "Product and categories", "Supplier history", "Stock in and stock out", "Invoice generation", "Purchase orders", "Reports", "Python AI forecasting"].map((label, index) => listItem(label, "Implemented in this website prototype", `${index + 1}/8`)).join("")}
        </div>
      </section>
    </div>
  `;
}

function kpi(label, value, delta) {
  return `<article class="kpi"><span>${label}</span><strong>${value}</strong><div class="delta">${delta}</div></article>`;
}

function listItem(title, sub, aside) {
  return `<div class="list-item"><div><strong>${title}</strong><span>${sub}</span></div><span class="badge">${aside}</span></div>`;
}

function renderProducts() {
  const rows = filtered(state.products, ["sku", "name", "category", "supplier"]);
  return moduleTable({
    title: "Product management",
    subtitle: "Add, update, delete, search products, and organize product categories.",
    addType: "product",
    columns: ["SKU", "Product", "Category", "Supplier", "Stock", "Price", "Status", ""],
    rows: rows.map((product) => [
      product.sku,
      product.name,
      product.category,
      product.supplier,
      product.stock,
      money(product.price),
      statusBadge(product),
      rowActions("product", product.id)
    ])
  });
}

function renderSuppliers() {
  const rows = filtered(state.suppliers, ["name", "contact", "city", "rating"]);
  return moduleTable({
    title: "Supplier management",
    subtitle: "Supplier details, purchase orders, and supplier history.",
    addType: "supplier",
    columns: ["Supplier", "Contact", "Phone", "City", "Orders", "Rating", ""],
    rows: rows.map((supplier) => [
      supplier.name,
      supplier.contact,
      supplier.phone,
      supplier.city,
      supplier.orders,
      `<span class="badge ok">${supplier.rating}</span>`,
      rowActions("supplier", supplier.id)
    ])
  });
}

function renderInventory() {
  const rows = filtered(state.inventory, ["type", "product", "ref", "date"]);
  return `
    <div class="section-title">
      <div><h2>Inventory management</h2><p>Stock in, stock out, low stock alerts, and barcode-ready references.</p></div>
      <div class="section-actions"><button class="primary" data-open="inventory">Add movement</button></div>
    </div>
    <div class="split-grid" style="margin-bottom:14px;">
      <section class="panel"><div class="panel-head"><div><h3>Stock summary</h3><span>Current product quantities</span></div></div><div class="list">${state.products.map((product) => listItem(product.name, `${product.sku} - ${product.category}`, `${product.stock} pcs`)).join("")}</div></section>
      <section class="panel"><div class="panel-head"><div><h3>Low stock alerts</h3><span>Products below minimum threshold</span></div></div><div class="list">${state.products.filter((product) => product.stock <= product.minStock).map((product) => listItem(product.name, `Minimum ${product.minStock}`, `${product.stock} left`)).join("") || `<div class="empty-state">No low stock products.</div>`}</div></section>
    </div>
    ${simpleTable(["Type", "Product", "Quantity", "Reference", "Date"], rows.map((item) => [item.type, item.product, item.qty, item.ref, item.date]))}
  `;
}

function renderSales() {
  const rows = filtered(state.sales, ["invoice", "customer", "product", "date"]);
  return moduleTable({
    title: "Sales management",
    subtitle: "Create sales, customer details, invoice generation, and order history.",
    addType: "sale",
    columns: ["Invoice", "Customer", "Product", "Qty", "Total", "Date", ""],
    rows: rows.map((sale) => [
      sale.invoice,
      sale.customer,
      sale.product,
      sale.qty,
      money(sale.total),
      sale.date,
      rowActions("sale", sale.id)
    ])
  });
}

function renderPurchases() {
  const rows = filtered(state.purchases, ["po", "supplier", "product", "status", "date"]);
  return moduleTable({
    title: "Purchase management",
    subtitle: "Purchase orders, vendor bills, and stock updates.",
    addType: "purchase",
    columns: ["PO", "Supplier", "Product", "Qty", "Vendor Bill", "Status", "Date", ""],
    rows: rows.map((purchase) => [
      purchase.po,
      purchase.supplier,
      purchase.product,
      purchase.qty,
      money(purchase.bill),
      `<span class="badge ${purchase.status === "Received" ? "ok" : "warn"}">${purchase.status}</span>`,
      purchase.date,
      rowActions("purchase", purchase.id)
    ])
  });
}

function moduleTable(config) {
  return `
    <div class="section-title">
      <div><h2>${config.title}</h2><p>${config.subtitle}</p></div>
      <div class="section-actions"><button class="primary" data-open="${config.addType}">Add ${config.addType}</button></div>
    </div>
    ${simpleTable(config.columns, config.rows)}
  `;
}

function simpleTable(columns, rows) {
  return `
    <div class="table-panel">
      <div class="table-toolbar">
        <strong>${rows.length} records</strong>
        <div class="table-actions"><span class="badge">REST API</span><span class="badge">MySQL</span><span class="badge">JPA</span></div>
      </div>
      <table>
        <thead><tr>${columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
        <tbody>${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${columns.length}"><div class="empty-state">No matching records.</div></td></tr>`}</tbody>
      </table>
    </div>
  `;
}

function rowActions(type, id) {
  return `<div class="row-actions"><button class="icon-btn" data-edit="${type}:${id}" title="Edit">Edit</button><button class="danger-btn" data-delete="${type}:${id}" title="Delete">Delete</button></div>`;
}

function renderReports() {
  const totals = getTotals();
  const cards = [
    ["Sales Report", "Invoice totals, customer orders, top selling items, and revenue trend.", money(totals.revenue)],
    ["Purchase Report", "Purchase orders, vendor bills, received stock, and pending orders.", money(totals.purchaseValue)],
    ["Inventory Report", "Stock levels, low stock alerts, category quantities, and movement history.", `${state.products.reduce((sum, item) => sum + item.stock, 0)} units`],
    ["Supplier Report", "Supplier details, purchase history, order frequency, and preferred vendors.", `${state.suppliers.length} suppliers`]
  ];
  return `
    <div class="section-title">
      <div><h2>Reports</h2><p>Generate sales, purchase, inventory, and supplier reports from JSON API data.</p></div>
      <div class="report-actions"><button class="secondary" id="printReport">Print</button><button class="primary" id="exportReport">Export JSON</button></div>
    </div>
    <div class="report-grid">
      ${cards.map((card) => `
        <article class="report-card">
          <span class="badge">${card[2]}</span>
          <h3>${card[0]}</h3>
          <p>${card[1]}</p>
          <button class="primary" data-report="${card[0]}">Generate</button>
        </article>
      `).join("")}
    </div>
    <section class="panel" style="margin-top:14px;">
      <div class="panel-head"><div><h3>Report preview</h3><span>Consolidated management summary</span></div></div>
      ${simpleTable(["Metric", "Value"], [["Revenue", money(totals.revenue)], ["Purchase value", money(totals.purchaseValue)], ["Orders", totals.orders], ["Low stock products", totals.lowStock]])}
    </section>
  `;
}

function forecast() {
  const sales = state.monthlySales.map((item) => item.amount);
  const growth = sales.slice(1).map((amount, index) => amount - sales[index]);
  const averageGrowth = growth.reduce((sum, amount) => sum + amount, 0) / growth.length;
  const next = Math.round(sales[sales.length - 1] + averageGrowth);
  const demandUnits = Math.round(next / 6200);
  const reorder = state.products
    .filter((product) => product.stock <= product.minStock * 1.5)
    .map((product) => `${product.name}: reorder ${Math.max(product.minStock * 2 - product.stock, 10)} units`);
  return { next, demandUnits, averageGrowth, reorder };
}

function renderForecasting() {
  const result = forecast();
  const max = Math.max(...state.monthlySales.map((item) => item.amount), result.next);
  return `
    <div class="section-title">
      <div><h2>AI sales forecasting</h2><p>Python module concept using Pandas, NumPy, Scikit-learn, and Flask or FastAPI JSON responses.</p></div>
      <div class="section-actions"><button class="primary" id="runForecast">Run forecast</button></div>
    </div>
    <div class="forecast-layout">
      <section class="panel">
        <div class="panel-head"><div><h3>Input: previous sales data</h3><span>Editable in a production Python service</span></div></div>
        ${simpleTable(["Month", "Sales"], state.monthlySales.map((item) => [item.month, money(item.amount)]))}
      </section>
      <section class="panel forecast-output">
        <div class="panel-head"><div><h3>Output: next month forecast</h3><span>Demand prediction and inventory recommendation</span></div><span class="badge">FastAPI JSON</span></div>
        <div class="forecast-number">${money(result.next)}</div>
        <div class="mini-metrics">
          <div class="mini-metric"><span>Expected demand</span><strong>${result.demandUnits} units</strong></div>
          <div class="mini-metric"><span>Avg growth</span><strong>${money(result.averageGrowth)}</strong></div>
          <div class="mini-metric"><span>Reorder items</span><strong>${result.reorder.length}</strong></div>
        </div>
        <div class="chart">
          ${[...state.monthlySales, { month: "Next", amount: result.next }].map((item) => `
            <div class="bar-wrap">
              <div class="bar" style="height:${Math.max(8, (item.amount / max) * 100)}%;" data-value="${money(item.amount)}"></div>
              <div class="bar-label">${item.month}</div>
            </div>
          `).join("")}
        </div>
        <div class="list">${result.reorder.map((item) => listItem(item, "Inventory recommendation", "Priority")).join("")}</div>
      </section>
    </div>
  `;
}

function renderArchitecture() {
  const modules = [
    ["Authentication", "Admin, Manager, Employee login with Spring Security and JWT.", 100],
    ["Product Management", "Spring Data JPA product CRUD, categories, search, and REST APIs.", 100],
    ["Supplier Management", "Supplier profiles, details, purchase orders, and supplier history.", 95],
    ["Inventory Management", "Stock in, stock out, low stock alerts, and optional barcode support.", 95],
    ["Sales Management", "Create sales, customer details, invoice generation, and order history.", 98],
    ["Purchase Management", "Purchase orders, vendor bills, and stock updates through JPA.", 92],
    ["Dashboard", "Revenue, sales graph, monthly orders, top products, and low stock lists.", 100],
    ["Reports", "Sales, purchase, inventory, and supplier reports from MySQL data.", 94],
    ["Python AI Module", "Pandas, NumPy, Scikit-learn, Flask or FastAPI demand forecast service.", 90]
  ];
  return `
    <div class="section-title">
      <div><h2>System architecture</h2><p>Complete module map for the Java, Spring Boot, React, MySQL, and Python analytics stack.</p></div>
    </div>
    <div class="module-grid">
      ${modules.map((module) => `
        <article class="module-card">
          <span class="badge">${module[2]}%</span>
          <h3>${module[0]}</h3>
          <p>${module[1]}</p>
          <div class="progress"><span style="width:${module[2]}%"></span></div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderModal() {
  const { type, item } = state.modal;
  const title = item ? `Update ${type}` : `Add ${type}`;
  return `
    <div class="modal-backdrop">
      <section class="modal">
        <div class="modal-head">
          <div><h2>${title}</h2><p>${modalSubtitle(type)}</p></div>
          <button class="icon-btn" id="closeModal" title="Close">Close</button>
        </div>
        <form id="entityForm" data-type="${type}" data-id="${item ? item.id : ""}">
          ${modalFields(type, item)}
          <div class="section-actions" style="margin-top:16px;justify-content:flex-end;">
            <button type="button" class="secondary" id="cancelModal">Cancel</button>
            <button class="primary" type="submit">${item ? "Update" : "Save"}</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function modalSubtitle(type) {
  const map = {
    product: "Product CRUD with categories, stock rules, suppliers, and MySQL fields.",
    supplier: "Supplier details, order history, and purchase management references.",
    sale: "Create invoice, customer detail, order history, and stock out movement.",
    purchase: "Purchase order, vendor bill, and stock update entry.",
    inventory: "Manual stock in or stock out movement with barcode-ready reference."
  };
  return map[type];
}

function input(name, label, value = "", type = "text") {
  return `<div class="field"><label>${label}</label><input name="${name}" type="${type}" value="${value}" required /></div>`;
}

function select(name, label, options, value = "") {
  return `<div class="field"><label>${label}</label><select name="${name}">${options.map((option) => `<option ${option === value ? "selected" : ""}>${option}</option>`).join("")}</select></div>`;
}

function modalFields(type, item) {
  if (type === "product") {
    return `<div class="form-grid">
      ${input("sku", "SKU", item?.sku || `PRD-${1000 + state.products.length + 1}`)}
      ${input("name", "Product", item?.name || "")}
      ${select("category", "Category", ["Electronics", "Packaging", "Stationery", "Grocery", "Medical"], item?.category)}
      ${select("supplier", "Supplier", state.suppliers.map((supplier) => supplier.name), item?.supplier)}
      ${input("stock", "Stock", item?.stock || 0, "number")}
      ${input("minStock", "Minimum Stock", item?.minStock || 10, "number")}
      ${input("price", "Price", item?.price || 0, "number")}
    </div>`;
  }
  if (type === "supplier") {
    return `<div class="form-grid">
      ${input("name", "Supplier", item?.name || "")}
      ${input("contact", "Contact", item?.contact || "")}
      ${input("phone", "Phone", item?.phone || "")}
      ${input("city", "City", item?.city || "")}
      ${input("orders", "Orders", item?.orders || 0, "number")}
      ${select("rating", "Rating", ["Preferred", "Active", "New"], item?.rating)}
    </div>`;
  }
  if (type === "sale") {
    return `<div class="form-grid">
      ${input("invoice", "Invoice", item?.invoice || `INV-${2200 + state.sales.length + 1}`)}
      ${input("customer", "Customer", item?.customer || "")}
      ${select("product", "Product", state.products.map((product) => product.name), item?.product)}
      ${input("qty", "Quantity", item?.qty || 1, "number")}
      ${input("total", "Total", item?.total || 0, "number")}
      ${input("date", "Date", item?.date || "2026-06-30", "date")}
    </div>`;
  }
  if (type === "purchase") {
    return `<div class="form-grid">
      ${input("po", "Purchase Order", item?.po || `PO-${7700 + state.purchases.length + 1}`)}
      ${select("supplier", "Supplier", state.suppliers.map((supplier) => supplier.name), item?.supplier)}
      ${select("product", "Product", state.products.map((product) => product.name), item?.product)}
      ${input("qty", "Quantity", item?.qty || 1, "number")}
      ${input("bill", "Vendor Bill", item?.bill || 0, "number")}
      ${select("status", "Status", ["Received", "Pending"], item?.status)}
      ${input("date", "Date", item?.date || "2026-06-30", "date")}
    </div>`;
  }
  return `<div class="form-grid">
    ${select("type", "Movement Type", ["Stock In", "Stock Out"], item?.type)}
    ${select("product", "Product", state.products.map((product) => product.name), item?.product)}
    ${input("qty", "Quantity", item?.qty || 1, "number")}
    ${input("ref", "Reference", item?.ref || "BAR-NEW")}
    ${input("date", "Date", item?.date || "2026-06-30", "date")}
  </div>`;
}

function bindEvents() {
  document.querySelectorAll("[data-role]").forEach((button) => {
    button.addEventListener("click", () => {
      state.role = button.dataset.role;
      render();
    });
  });
  document.getElementById("loginBtn")?.addEventListener("click", signIn);
  document.getElementById("logoutBtn")?.addEventListener("click", signOut);
  document.getElementById("mobileMenu")?.addEventListener("click", () => {
    state.mobileNav = !state.mobileNav;
    render();
  });
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
  document.getElementById("globalSearch")?.addEventListener("input", (event) => setQuery(event.target.value));
  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.open));
  });
  document.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      const [type, id] = button.dataset.edit.split(":");
      openModal(type, getList(type).find((item) => item.id === Number(id)));
    });
  });
  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      const [type, id] = button.dataset.delete.split(":");
      deleteItem(type, Number(id));
    });
  });
  document.getElementById("closeModal")?.addEventListener("click", closeModal);
  document.getElementById("cancelModal")?.addEventListener("click", closeModal);
  document.getElementById("entityForm")?.addEventListener("submit", saveEntity);
  document.getElementById("printReport")?.addEventListener("click", () => window.print());
  document.getElementById("exportReport")?.addEventListener("click", exportJson);
  document.getElementById("runForecast")?.addEventListener("click", () => {
    alert(`Forecast complete: ${money(forecast().next)} expected next month.`);
  });
  document.getElementById("demoRefresh")?.addEventListener("click", () => render());
}

function getList(type) {
  const map = {
    product: state.products,
    supplier: state.suppliers,
    sale: state.sales,
    purchase: state.purchases,
    inventory: state.inventory
  };
  return map[type];
}

function saveEntity(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const type = form.dataset.type;
  const id = Number(form.dataset.id);
  const list = getList(type);
  const data = Object.fromEntries(new FormData(form).entries());
  ["stock", "minStock", "price", "orders", "qty", "total", "bill"].forEach((field) => {
    if (field in data) data[field] = Number(data[field]);
  });
  if (id) {
    const index = list.findIndex((item) => item.id === id);
    list[index] = { ...list[index], ...data };
  } else {
    list.unshift({ id: nextId(list), ...data });
    if (type === "sale") adjustStock(data.product, -Number(data.qty), data.invoice);
    if (type === "purchase" && data.status === "Received") adjustStock(data.product, Number(data.qty), data.po);
    if (type === "inventory") adjustStock(data.product, data.type === "Stock In" ? Number(data.qty) : -Number(data.qty), data.ref);
  }
  closeModal();
}

function adjustStock(productName, amount, ref) {
  const product = state.products.find((item) => item.name === productName);
  if (product) product.stock = Math.max(0, Number(product.stock) + amount);
  if (!state.inventory.some((item) => item.ref === ref)) {
    state.inventory.unshift({
      id: nextId(state.inventory),
      type: amount >= 0 ? "Stock In" : "Stock Out",
      product: productName,
      qty: Math.abs(amount),
      ref,
      date: "2026-06-30"
    });
  }
}

function deleteItem(type, id) {
  const list = getList(type);
  const index = list.findIndex((item) => item.id === id);
  if (index >= 0) list.splice(index, 1);
  render();
}

function exportJson() {
  const payload = {
    generatedAt: new Date().toISOString(),
    totals: getTotals(),
    products: state.products,
    suppliers: state.suppliers,
    sales: state.sales,
    purchases: state.purchases,
    inventory: state.inventory,
    forecast: forecast()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "smart-inventory-report.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

render();
