// ClassSphere - Auth Guard
// Include this script at the top of any page that requires login.
// It checks for a saved user/token and redirects to login if missing,
// or to the correct dashboard if the user is on the wrong one.

(function () {
  const userRaw = localStorage.getItem('classsphere_user');
  const token = localStorage.getItem('classsphere_token');

  if (!userRaw || !token) {
    // Not logged in at all — send to login
    window.location.href = 'login.html';
    return;
  }

  let user;
  try {
    user = JSON.parse(userRaw);
  } catch (e) {
    window.location.href = 'login.html';
    return;
  }

  // Map of role -> correct dashboard page
  const roleDashboard = {
    Student: 'timetable.html',
    Teacher: 'teacher-dashboard.html',
    Administrator: 'admin-dashboard.html'
  };

  // Pages every logged-in role is allowed to visit without being redirected away
  const sharedPages = ['timetable.html', 'video.html', 'notes.html', 'notification.html', 'chatbox.html'];

  const expectedPage = roleDashboard[user.role];
  const currentPage = window.location.pathname.split('/').pop();

  // If a logged-in user lands on a dashboard that isn't theirs (and it's not a shared page), send them to the right one
  if (expectedPage && currentPage !== expectedPage && !sharedPages.includes(currentPage)) {
    window.location.href = expectedPage;
  }
})();
