# Virtual Department Digital Notice Board
A beginner-friendly digital notice board for academic departments, built
using HTML, CSS, and JavaScript.

The website helps students and faculty find department announcements in
one place. Notices can be created, searched, filtered, pinned, and
archived.
Features
- Create notices: Faculty and Admin can publish announcements.
- Categories: Academic, Examination, Events, Placement, and
  General.
- Priority levels: Normal, High, and Urgent.
- Publish and expiry dates: Add dates to each notice. Expired
  notices appear in the archive view.
- Attachments: Select a file and display its filename with the
  notice.
- Search: Search notices by title or description.
- Pinned notices: Pin important announcements for quick access.
- Role selection: Student, Faculty, and Admin views.
- Archive: Archive notices and restore them later.
- Browser storage: Notices are saved in the browser using
  localStorage.
Technologies Used
- HTML -- website structure
- CSS -- website styling
- JavaScript -- website functionality
Project Files
Keep all three files in the same folder:
Department-Notice-Board/
├── index.html
├── style.css
└── script.js
- index.html contains the website content and connects the CSS and
  JavaScript files.
- style.css contains the design and layout.
- script.js contains the notice creation, search, pin, archive, and
  role-selection functions.
How to Run the Project
1. Download or clone this repository.
2. Make sure index.html, style.css, and script.js are in the same
   folder.
3. Open index.html in a web browser such as Google Chrome.
4. Select Faculty or Admin to create a notice.
5. Publish a notice and try the search, pin, archive, and filter
   options.
No additional software or package installation is required to run the
website.
Important Notes
This is a frontend learning project and demonstration.
- Notices are saved in the browser's localStorage. They are not
  shared automatically between different users or computers.
- The Student, Faculty, and Admin role selector is only a
  demonstration. It is not secure login or real access control.
- The attachment feature displays the selected filename. It does not
  upload the file to a server.
- For a real department-wide system, the project would need a backend,
  database, secure user authentication, and file-upload storage.
Future Improvements
- Add secure login for students, faculty, and administrators.
- Store notices in a shared database.
- Upload and download attachments.
- Add email or app notifications for important announcements.
- Add a department-specific dashboard.
Author
Created as a beginner-level academic web development project using HTML,
CSS, and JavaScript.
