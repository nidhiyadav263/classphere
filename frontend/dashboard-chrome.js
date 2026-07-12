// ClassSphere - Dashboard Chrome
// Injects the bottom navigation bar and floating action button (FAB)
// into any dashboard page. Include after auth-guard.js.
// Usage: <script src="dashboard-chrome.js" data-role="Teacher"></script>

(function () {
  const scriptTag = document.currentScript || document.querySelector('script[src*="dashboard-chrome.js"]');
  const role = (scriptTag && scriptTag.getAttribute('data-role')) || 'Student';

  const roleAccent = {
    Administrator: 'var(--role-admin)',
    Teacher: 'var(--role-teacher)',
    Student: 'var(--role-student)'
  }[role] || 'var(--role-admin)';

  // Apply the role accent as a CSS variable on :root so all .db-* components pick it up
  document.documentElement.style.setProperty('--role-accent', roleAccent);

  const navByRole = {
    Administrator: [
      { href: 'admin-dashboard.html', icon: '🗂️', label: 'Dashboard' },
      { href: 'timetable.html', icon: '📅', label: 'Timetable' },
      { href: 'notification.html', icon: '🔔', label: 'Notices' },
      { href: 'notes.html', icon: '📝', label: 'Notes' },
      { href: 'video.html', icon: '🎥', label: 'Live' }
    ],
    Teacher: [
      { href: 'teacher-dashboard.html', icon: '🗂️', label: 'Dashboard' },
      { href: 'timetable.html', icon: '📅', label: 'Timetable' },
      { href: 'notification.html', icon: '🔔', label: 'Notices' },
      { href: 'notes.html', icon: '📝', label: 'Notes' },
      { href: 'video.html', icon: '🎥', label: 'Live' }
    ],
    Student: [
      { href: 'timetable.html', icon: '📅', label: 'Timetable' },
      { href: 'notification.html', icon: '🔔', label: 'Notices' },
      { href: 'notes.html', icon: '📝', label: 'Notes' },
      { href: 'video.html', icon: '🎥', label: 'Live' },
      { href: 'chatbox.html', icon: '💬', label: 'Chat' }
    ]
  };

  const items = navByRole[role] || navByRole.Student;
  const currentPage = window.location.pathname.split('/').pop();

  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.innerHTML = items.map(item => `
    <a href="${item.href}" class="${currentPage === item.href ? 'active' : ''}">
      <span class="bn-icon">${item.icon}</span>
      <span>${item.label}</span>
    </a>
  `).join('');

  // Floating action button — quick actions vary slightly by role but default to chat + top action
  const fabActionsByRole = {
    Administrator: [
      { icon: '📢', label: 'Post notice', href: 'admin-dashboard.html#notice-title' },
      { icon: '💬', label: 'Open chat', href: 'chatbox.html' }
    ],
    Teacher: [
      { icon: '✅', label: 'Mark attendance', action: 'markAttendance' },
      { icon: '📤', label: 'Upload assignment', action: 'uploadAssignment' },
      { icon: '💬', label: 'Open chat', href: 'chatbox.html' }
    ],
    Student: [
      { icon: '📝', label: 'Add note', href: 'notes.html' },
      { icon: '💬', label: 'Open chat', href: 'chatbox.html' }
    ]
  };
  const fabActions = fabActionsByRole[role] || fabActionsByRole.Student;

  const fabMenu = document.createElement('div');
  fabMenu.className = 'fab-menu';
  fabMenu.id = 'fab-menu';
  fabMenu.innerHTML = fabActions.map(a => `
    <div class="fab-menu-item" data-action="${a.action || ''}" data-href="${a.href || ''}">
      <span class="fab-menu-icon">${a.icon}</span>
      <span>${a.label}</span>
    </div>
  `).join('');

  const fab = document.createElement('button');
  fab.className = 'fab';
  fab.id = 'fab-toggle';
  fab.setAttribute('aria-label', 'Quick actions');
  fab.textContent = '+';

  fab.addEventListener('click', () => {
    fabMenu.classList.toggle('open');
    fab.textContent = fabMenu.classList.contains('open') ? '×' : '+';
  });

  fabMenu.querySelectorAll('.fab-menu-item').forEach(el => {
    el.addEventListener('click', () => {
      const action = el.getAttribute('data-action');
      const href = el.getAttribute('data-href');
      if (action && typeof window[action] === 'function') {
        window[action]();
      } else if (href) {
        window.location.href = href;
      }
      fabMenu.classList.remove('open');
      fab.textContent = '+';
    });
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(fabMenu);
    document.body.appendChild(fab);
    document.body.appendChild(nav);
  });
})();
