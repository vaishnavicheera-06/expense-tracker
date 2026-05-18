/* ═══════════════════════════════════════
   EXPENSE TRACKER — Shared Layout
   ═══════════════════════════════════════ */

function renderLayout(mainHTML, title, subtitle) {
  const nav = `
  <div class="overlay"></div>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">💰</div>
      <div class="logo-text">Xpense<small>Personal Finance</small></div>
    </div>
    <div class="nav-label">Main Menu</div>
    <a class="nav-link" href="index.html"><span class="icon">📊</span> Dashboard</a>
    <a class="nav-link" href="expenses.html"><span class="icon">💸</span> Expenses</a>
    <a class="nav-link" href="add.html"><span class="icon">➕</span> Add Expense</a>
    <a class="nav-link" href="budget.html"><span class="icon">🎯</span> Budget</a>
    <a class="nav-link" href="reports.html"><span class="icon">📈</span> Reports</a>
    <div class="nav-spacer"></div>
    <div class="nav-version">Xpense v1.0 &nbsp;·&nbsp; Offline App</div>
  </aside>
  <div class="main">
    <div class="topbar">
      <div>
        <div class="topbar-title">${title}</div>
        <div class="topbar-sub">${subtitle}</div>
      </div>
      <div class="topbar-right">
        <button class="burger" aria-label="Menu">☰</button>
      </div>
    </div>
    <div class="content fade-in">
      ${mainHTML}
    </div>
  </div>`;
  document.body.innerHTML = nav;
  setActiveNav();
  initBurger();
}
