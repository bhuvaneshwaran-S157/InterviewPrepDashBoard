// ===== APP.JS – Main Application Logic =====

// ---- STATE ----
let state = {
  streak: parseInt(localStorage.getItem('streak') || '5'),
  totalSolved: parseInt(localStorage.getItem('totalSolved') || '197'),
  studyHours: parseInt(localStorage.getItem('studyHours') || '48'),
  pomodoroCount: parseInt(localStorage.getItem('pomodoroCount') || '0'),
  focusMinutes: parseInt(localStorage.getItem('focusMinutes') || '0'),
  goals: JSON.parse(localStorage.getItem('goals') || '[]'),
  notes: JSON.parse(localStorage.getItem('notes') || '[]'),
  mocks: JSON.parse(localStorage.getItem('mocks') || '[]'),
  dsaProgress: JSON.parse(localStorage.getItem('dsaProgress') || 'null'),
  theme: localStorage.getItem('theme') || 'dark',
  calendarDate: new Date(),
};

// Init DSA progress from data if not saved
if (!state.dsaProgress) {
  state.dsaProgress = {};
  DSA_TOPICS.forEach(t => { state.dsaProgress[t.id] = t.solved; });
  saveState();
}

function saveState() {
  localStorage.setItem('streak', state.streak);
  localStorage.setItem('totalSolved', state.totalSolved);
  localStorage.setItem('studyHours', state.studyHours);
  localStorage.setItem('pomodoroCount', state.pomodoroCount);
  localStorage.setItem('focusMinutes', state.focusMinutes);
  localStorage.setItem('goals', JSON.stringify(state.goals));
  localStorage.setItem('notes', JSON.stringify(state.notes));
  localStorage.setItem('mocks', JSON.stringify(state.mocks));
  localStorage.setItem('dsaProgress', JSON.stringify(state.dsaProgress));
  localStorage.setItem('theme', state.theme);
}

// ---- THEME ----
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const icon = t === 'dark' ? 'fa-moon' : 'fa-sun';
  document.querySelectorAll('#themeToggle i, #themeToggle2 i').forEach(el => {
    el.className = `fa-solid ${icon}`;
  });
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(state.theme);
  saveState();
}

// ---- NAVIGATION ----
function showSection(id) {
  document.getElementById('landing').classList.toggle('active-section', id === 'landing');
  document.getElementById('landing').classList.toggle('hidden', id !== 'landing');
  document.getElementById('dashboard').classList.toggle('hidden', id !== 'dashboard');
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById(`page-${pageId}`);
  if (page) page.classList.add('active');
  document.querySelectorAll(`.nav-item[data-page="${pageId}"]`).forEach(n => n.classList.add('active'));

  // Render charts only when analytics page is shown
  if (pageId === 'analytics') renderAnalyticsCharts();
  if (pageId === 'overview') renderOverviewChart();
}

// ---- OVERVIEW ----
function renderOverview() {
  document.getElementById('streakCount').textContent = state.streak;
  document.getElementById('totalSolved').textContent = state.totalSolved;
  document.getElementById('studyHours').textContent = state.studyHours + 'h';
  document.getElementById('goalsCompleted').textContent = state.goals.filter(g => g.done).length;
  document.getElementById('topicsCompleted').textContent =
    DSA_TOPICS.filter(t => (state.dsaProgress[t.id] || 0) >= t.total).length;

  // Motivational quote
  document.getElementById('motivationalQuote').textContent =
    QUOTES[Math.floor(Math.random() * QUOTES.length)];

  // Quick DSA (top 5)
  const container = document.getElementById('quickDSA');
  container.innerHTML = DSA_TOPICS.slice(0, 5).map(t => {
    const solved = state.dsaProgress[t.id] || 0;
    const pct = Math.round((solved / t.total) * 100);
    return `<div class="progress-item">
      <div class="progress-label"><span>${t.name}</span><span>${solved}/${t.total}</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');

  // Today's schedule
  const sched = document.getElementById('todaySchedule');
  sched.innerHTML = TODAY_SCHEDULE.map(s =>
    `<div class="schedule-item"><div class="schedule-dot"></div><div><strong>${s.time}</strong> – ${s.task}</div></div>`
  ).join('');
}

let overviewChartInst = null;
function renderOverviewChart() {
  const ctx = document.getElementById('overviewChart');
  if (!ctx) return;
  if (overviewChartInst) overviewChartInst.destroy();
  overviewChartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Problems Solved',
        data: [8, 12, 6, 15, 10, 18, 9],
        backgroundColor: 'rgba(108,99,255,0.6)',
        borderRadius: 6,
      }]
    },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
  });
}

// ---- DSA TRACKER ----
function renderDSA(filter = 'all', search = '') {
  const container = document.getElementById('dsaTopics');
  let topics = DSA_TOPICS;
  if (filter !== 'all') topics = topics.filter(t => t.difficulty === filter);
  if (search) topics = topics.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  container.innerHTML = topics.map(t => {
    const solved = state.dsaProgress[t.id] || 0;
    const pct = Math.round((solved / t.total) * 100);
    return `<div class="dsa-card">
      <div class="dsa-card-header">
        <h4>${t.name}</h4>
        <span class="difficulty-badge ${t.difficulty}">${t.difficulty}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="dsa-card-footer">
        <span>${solved} / ${t.total} solved (${pct}%)</span>
        <div>
          <button onclick="updateDSA(${t.id}, -1)">−</button>
          <button onclick="updateDSA(${t.id}, 1)">+</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function updateDSA(id, delta) {
  const topic = DSA_TOPICS.find(t => t.id === id);
  if (!topic) return;
  state.dsaProgress[id] = Math.max(0, Math.min(topic.total, (state.dsaProgress[id] || 0) + delta));
  state.totalSolved = Object.values(state.dsaProgress).reduce((a, b) => a + b, 0);
  saveState();
  renderDSA(document.getElementById('dsaFilter').value, document.getElementById('dsaSearch').value);
  renderOverview();
}

// ---- ANALYTICS CHARTS ----
let weeklyChartInst = null, diffChartInst = null, progChartInst = null;
function renderAnalyticsCharts() {
  const weekCtx = document.getElementById('weeklyChart');
  const diffCtx = document.getElementById('difficultyChart');
  const progCtx = document.getElementById('progressChart');

  if (weeklyChartInst) weeklyChartInst.destroy();
  if (diffChartInst) diffChartInst.destroy();
  if (progChartInst) progChartInst.destroy();

  weeklyChartInst = new Chart(weekCtx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ label: 'Hours', data: [3, 5, 4, 6, 5, 8, 4], borderColor: '#6c63ff', backgroundColor: 'rgba(108,99,255,0.1)', fill: true, tension: 0.4 }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
  });

  diffChartInst = new Chart(diffCtx, {
    type: 'doughnut',
    data: {
      labels: ['Easy', 'Medium', 'Hard'],
      datasets: [{ data: [89, 72, 36], backgroundColor: ['#22c55e', '#f97316', '#ef4444'] }]
    },
    options: { plugins: { legend: { position: 'bottom' } } }
  });

  progChartInst = new Chart(progCtx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
      datasets: [{ label: 'Total Solved', data: [20, 45, 70, 100, 130, 155, 180, state.totalSolved], borderColor: '#a78bfa', backgroundColor: 'rgba(167,139,250,0.1)', fill: true, tension: 0.4 }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
  });
}

// ---- AI TOOLS ----
function renderAIQuestions() {
  const company = document.getElementById('aiCompany').value;
  const questions = AI_QUESTIONS[company] || [];
  document.getElementById('aiQuestions').innerHTML = questions.map(q =>
    `<div class="ai-q-item"><div class="q-tag">${q.tag}</div>${q.q}</div>`
  ).join('');
}

function reviewResume() {
  const text = document.getElementById('resumeInput').value.trim();
  const box = document.getElementById('resumeFeedback');
  if (!text) { box.innerHTML = '⚠️ Please paste your resume text first.'; box.classList.remove('hidden'); return; }
  const tips = [
    '✅ Add quantifiable achievements (e.g., "Improved API response time by 35%")',
    '✅ Use strong action verbs: Built, Designed, Optimized, Led, Deployed',
    '⚠️ Avoid generic phrases like "team player" or "hard worker"',
    '✅ Include GitHub/LinkedIn links prominently',
    '⚠️ Keep resume to 1 page for < 3 years experience',
    '✅ Tailor skills section to match job description keywords',
  ];
  box.innerHTML = tips.join('<br/>');
  box.classList.remove('hidden');
}

function loadRoadmap() {
  const company = document.getElementById('roadmapCompany').value;
  const steps = ROADMAPS[company] || [];
  document.getElementById('roadmapContent').innerHTML = steps.map((s, i) =>
    `<div class="roadmap-item"><i class="fa-solid fa-circle-check"></i> <strong>Step ${i + 1}:</strong> ${s}</div>`
  ).join('');
}

function renderBehavioralTips() {
  document.getElementById('behavioralTips').innerHTML = BEHAVIORAL_TIPS.map(t =>
    `<div class="tip-item">${t}</div>`
  ).join('');
}

// ---- CALENDAR ----
function renderCalendar() {
  const d = state.calendarDate;
  const year = d.getFullYear(), month = d.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const eventDays = state.mocks.map(m => new Date(m.date).getDate());

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  let html = `<div class="cal-header">
    <button class="btn-link" onclick="changeMonth(-1)">‹</button>
    <span>${monthNames[month]} ${year}</span>
    <button class="btn-link" onclick="changeMonth(1)">›</button>
  </div>`;
  html += dayNames.map(d => `<div class="cal-day-name">${d}</div>`).join('');

  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const hasEvent = eventDays.includes(day);
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${hasEvent && !isToday ? 'has-event' : ''}">${day}</div>`;
  }
  document.getElementById('calendar').innerHTML = html;
}

function changeMonth(delta) {
  state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + delta, 1);
  renderCalendar();
}

// ---- MOCK INTERVIEWS ----
function renderMocks() {
  const list = document.getElementById('mockList');
  if (!state.mocks.length) { list.innerHTML = '<p style="color:var(--text2);font-size:13px">No interviews scheduled.</p>'; return; }
  list.innerHTML = state.mocks.map((m, i) =>
    `<div class="mock-item">
      <div class="mock-info"><strong>${m.company} – ${m.type}</strong><span>${new Date(m.date).toLocaleString()}</span></div>
      <button onclick="deleteMock(${i})"><i class="fa-solid fa-trash"></i></button>
    </div>`
  ).join('');
}

function scheduleMock() {
  const company = document.getElementById('mockCompany').value.trim();
  const date = document.getElementById('mockDate').value;
  const type = document.getElementById('mockType').value;
  if (!company || !date) return alert('Please fill in company and date.');
  state.mocks.push({ company, date, type });
  saveState();
  renderMocks();
  renderCalendar();
  document.getElementById('mockCompany').value = '';
  document.getElementById('mockDate').value = '';
}

function deleteMock(i) {
  state.mocks.splice(i, 1);
  saveState();
  renderMocks();
  renderCalendar();
}

// ---- NOTES ----
function renderNotes() {
  const grid = document.getElementById('notesGrid');
  if (!state.notes.length) { grid.innerHTML = '<p style="color:var(--text2)">No notes yet. Click "+ New Note" to add one.</p>'; return; }
  grid.innerHTML = state.notes.map((n, i) =>
    `<div class="note-card">
      <button class="note-delete" onclick="deleteNote(${i})"><i class="fa-solid fa-xmark"></i></button>
      <h4>${n.title}</h4>
      <p>${n.content}</p>
      <div class="note-date">${n.date}</div>
    </div>`
  ).join('');
}

function addNote() {
  const title = prompt('Note title:');
  if (!title) return;
  const content = prompt('Note content:');
  if (!content) return;
  state.notes.unshift({ title, content, date: new Date().toLocaleDateString() });
  saveState();
  renderNotes();
}

function deleteNote(i) {
  state.notes.splice(i, 1);
  saveState();
  renderNotes();
}

// ---- GOALS ----
function renderGoals() {
  const list = document.getElementById('goalsList');
  if (!state.goals.length) { list.innerHTML = '<p style="color:var(--text2);font-size:13px">No goals yet.</p>'; return; }
  list.innerHTML = state.goals.map((g, i) =>
    `<div class="goal-item ${g.done ? 'done' : ''}">
      <input type="checkbox" ${g.done ? 'checked' : ''} onchange="toggleGoal(${i})"/>
      <div class="goal-info">
        <strong>${g.title}</strong>
        <span>${g.category} · Due: ${g.date || 'No date'}</span>
      </div>
      <button class="goal-delete" onclick="deleteGoal(${i})"><i class="fa-solid fa-trash"></i></button>
    </div>`
  ).join('');
  document.getElementById('goalsCompleted').textContent = state.goals.filter(g => g.done).length;
}

function addGoal() {
  const title = document.getElementById('goalTitle').value.trim();
  const date = document.getElementById('goalDate').value;
  const category = document.getElementById('goalCategory').value;
  if (!title) return;
  state.goals.push({ title, date, category, done: false });
  saveState();
  renderGoals();
  document.getElementById('goalTitle').value = '';
  document.getElementById('goalDate').value = '';
}

function toggleGoal(i) {
  state.goals[i].done = !state.goals[i].done;
  saveState();
  renderGoals();
}

function deleteGoal(i) {
  state.goals.splice(i, 1);
  saveState();
  renderGoals();
}

// ---- POMODORO TIMER ----
let timerInterval = null, timerRunning = false, timerSeconds = 25 * 60, timerTotal = 25 * 60;

function updateTimerDisplay() {
  const m = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
  const s = (timerSeconds % 60).toString().padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
  const pct = timerSeconds / timerTotal;
  const circumference = 565;
  document.getElementById('timerCircle').style.strokeDashoffset = circumference * pct;
}

function startTimer() {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStart').innerHTML = '<i class="fa-solid fa-play"></i> Start';
    return;
  }
  timerRunning = true;
  document.getElementById('timerStart').innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
  timerInterval = setInterval(() => {
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timerStart').innerHTML = '<i class="fa-solid fa-play"></i> Start';
      if (timerTotal === 25 * 60) {
        state.pomodoroCount++;
        state.focusMinutes += 25;
        saveState();
        document.getElementById('pomodoroCount').textContent = state.pomodoroCount;
        document.getElementById('focusTime').textContent = state.focusMinutes + 'm';
      }
      alert('⏰ Session complete!');
      return;
    }
    timerSeconds--;
    updateTimerDisplay();
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = timerTotal;
  document.getElementById('timerStart').innerHTML = '<i class="fa-solid fa-play"></i> Start';
  updateTimerDisplay();
}

function setTimerMode(minutes) {
  clearInterval(timerInterval);
  timerRunning = false;
  timerTotal = minutes * 60;
  timerSeconds = timerTotal;
  document.getElementById('timerStart').innerHTML = '<i class="fa-solid fa-play"></i> Start';
  updateTimerDisplay();
}

// ---- EXPORT PDF ----
function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text('PrepAI – Progress Report', 20, 20);
  doc.setFontSize(12);
  doc.text(`Total Problems Solved: ${state.totalSolved}`, 20, 40);
  doc.text(`Study Hours: ${state.studyHours}h`, 20, 52);
  doc.text(`Current Streak: ${state.streak} days`, 20, 64);
  doc.text(`Goals Completed: ${state.goals.filter(g => g.done).length}`, 20, 76);
  doc.text('DSA Topic Progress:', 20, 92);
  DSA_TOPICS.forEach((t, i) => {
    const solved = state.dsaProgress[t.id] || 0;
    doc.text(`  ${t.name}: ${solved}/${t.total}`, 20, 104 + i * 12);
  });
  doc.save('PrepAI_Progress.pdf');
}

// ---- SEARCH ----
function handleSearch(query) {
  if (!query) return;
  showPage('dsa');
  document.getElementById('dsaSearch').value = query;
  renderDSA('all', query);
}

// ---- NOTIFICATIONS ----
function toggleNotifPanel() {
  document.getElementById('notifPanel').classList.toggle('hidden');
}

// ---- KEYBOARD SHORTCUTS ----
document.addEventListener('keydown', e => {
  if (e.altKey) {
    const map = { '1': 'overview', '2': 'dsa', '3': 'analytics', '4': 'ai-tools', '5': 'planner', '6': 'notes', '7': 'goals', '8': 'timer' };
    if (map[e.key]) { showPage(map[e.key]); e.preventDefault(); }
  }
});

// ---- EVENT LISTENERS ----
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);

  // Landing
  document.getElementById('goToDashboard').onclick = () => showSection('dashboard');
  document.getElementById('startFree').onclick = () => showSection('dashboard');
  document.getElementById('watchDemo').onclick = () => alert('Demo: Explore the dashboard by clicking "Launch Dashboard"!');
  document.getElementById('backToLanding').onclick = () => showSection('landing');
  document.getElementById('themeToggle').onclick = toggleTheme;
  document.getElementById('themeToggle2').onclick = toggleTheme;

  // Hamburger (landing mobile)
  document.getElementById('hamburger').onclick = () => {
    document.querySelector('.nav-links').style.display =
      document.querySelector('.nav-links').style.display === 'flex' ? 'none' : 'flex';
  };

  // Sidebar toggle (dashboard mobile)
  document.getElementById('sidebarToggle').onclick = () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebar').classList.toggle('collapsed');
  };

  // Sidebar nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      showPage(item.dataset.page);
    });
  });

  // btn-link "View All" in overview
  document.querySelectorAll('.btn-link[data-page]').forEach(btn => {
    btn.onclick = () => showPage(btn.dataset.page);
  });

  // Search
  document.getElementById('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSearch(e.target.value.trim());
  });

  // DSA filters
  document.getElementById('dsaSearch').addEventListener('input', e =>
    renderDSA(document.getElementById('dsaFilter').value, e.target.value));
  document.getElementById('dsaFilter').addEventListener('change', e =>
    renderDSA(e.target.value, document.getElementById('dsaSearch').value));

  // AI Tools
  document.getElementById('generateQ').onclick = renderAIQuestions;
  document.getElementById('reviewResume').onclick = reviewResume;
  document.getElementById('loadRoadmap').onclick = loadRoadmap;

  // Planner
  document.getElementById('scheduleMock').onclick = scheduleMock;

  // Notes
  document.getElementById('addNote').onclick = addNote;

  // Goals
  document.getElementById('addGoal').onclick = addGoal;

  // Timer
  document.getElementById('timerStart').onclick = startTimer;
  document.getElementById('timerReset').onclick = resetTimer;
  document.querySelectorAll('.timer-mode-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.timer-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setTimerMode(parseInt(btn.dataset.mode));
    };
  });

  // Notifications
  document.getElementById('notifBtn').onclick = toggleNotifPanel;

  // Export PDF
  document.getElementById('exportPDF').onclick = exportPDF;

  // Initial renders
  renderOverview();
  renderOverviewChart();
  renderDSA();
  renderBehavioralTips();
  renderCalendar();
  renderMocks();
  renderNotes();
  renderGoals();
  updateTimerDisplay();
  document.getElementById('pomodoroCount').textContent = state.pomodoroCount;
  document.getElementById('focusTime').textContent = state.focusMinutes + 'm';
});
