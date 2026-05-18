/* ═══════════════════════════════════════
   EXPENSE TRACKER — Core Data & Utilities
   ═══════════════════════════════════════ */

const CATEGORIES = {
  food:          { label:'Food & Dining',   emoji:'🍔', color:'#f6993f', bg:'rgba(246,153,63,0.12)' },
  transport:     { label:'Transport',       emoji:'🚗', color:'#5b9cf6', bg:'rgba(91,156,246,0.12)' },
  shopping:      { label:'Shopping',        emoji:'🛍️', color:'#f687b3', bg:'rgba(246,135,179,0.12)' },
  health:        { label:'Health',          emoji:'💊', color:'#68d391', bg:'rgba(104,211,145,0.12)' },
  bills:         { label:'Bills & Utils',   emoji:'⚡', color:'#c8f135', bg:'rgba(200,241,53,0.12)' },
  entertainment: { label:'Entertainment',   emoji:'🎬', color:'#9f7aea', bg:'rgba(159,122,234,0.12)' },
  education:     { label:'Education',       emoji:'📚', color:'#4fd1c5', bg:'rgba(79,209,197,0.12)' },
  travel:        { label:'Travel',          emoji:'✈️', color:'#76e4f7', bg:'rgba(118,228,247,0.12)' },
  savings:       { label:'Savings',         emoji:'🏦', color:'#c8f135', bg:'rgba(200,241,53,0.12)' },
  other:         { label:'Other',           emoji:'📦', color:'#9b9baf', bg:'rgba(155,155,175,0.12)' },
};

const BUDGETS_KEY  = 'xp_budgets_v1';
const EXPENSES_KEY = 'xp_expenses_v2';

function loadExpenses() {
  return JSON.parse(localStorage.getItem(EXPENSES_KEY) || '[]');
}
function saveExpenses(arr) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(arr));
}
function loadBudgets() {
  return JSON.parse(localStorage.getItem(BUDGETS_KEY) || '{}');
}
function saveBudgets(obj) {
  localStorage.setItem(BUDGETS_KEY, JSON.stringify(obj));
}

function formatINR(n) {
  return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function formatDate(str) {
  return new Date(str + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}
function currentYM() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
}
function monthName(ym) {
  const [y, m] = ym.split('-');
  return new Date(+y, +m-1, 1).toLocaleDateString('en-IN', { month:'long', year:'numeric' });
}

/* sidebar active link */
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page || a.getAttribute('href') === '../' + page);
  });
}

/* mobile burger */
function initBurger() {
  const burger  = document.querySelector('.burger');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.overlay');
  if (!burger) return;
  burger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  });
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initBurger();
});
