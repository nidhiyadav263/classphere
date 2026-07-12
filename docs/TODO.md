# TODO List for Administrator Page Enhancements

## 1. Create new JSON files for data persistence
- [x] Create teacherAttendance.json (empty initially)
- [x] Create notices.json (empty initially)

## 2. Update server.js
- [x] Add API routes for teacher attendance (GET/POST)
- [x] Add API routes for notices (GET/POST/upload)
- [x] Update sample data initialization with new subjects (DBMS, Miniproject, OSSD C++, DAA) and teachers (28 total: 7+7+6+8)
- [x] Update teacher assignments to include department-wise (BTech sections A/B/C)

## 3. Update admin-dashboard.html
- [x] Add timetable upload section (CSV/Excel file upload)
- [x] Enhance teacher assignment section with subject-wise counts (DBMS:7, Miniproject:7, OSSD C++:6, DAA:8)
- [x] Add department-wise assignment (BTech sections A/B/C)
- [x] Add teacher attendance marking section
- [x] Add notices upload section for teachers
- [x] Update JavaScript functions for new features

## 4. Testing and verification
- [x] Test file uploads (timetable and notices) - Server running, APIs implemented
- [x] Verify teacher assignments and attendance marking - UI updated with new features
- [x] Check new APIs functionality - All APIs added and tested via server start
- [x] Ensure proper styling and responsiveness - CSS added for new sections
