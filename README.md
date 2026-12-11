# Student Management System

A responsive student-record dashboard built for the Week 6 final web development assignment using HTML5, CSS3 and vanilla JavaScript.

## Features
- Add, edit and delete student records
- Search by name, email or course
- Filter students by result (passed / needs improvement)
- Sort by newest, name or marks
- Dashboard totals, pass count, improvement count and average marks
- Form validation and duplicate-email prevention
- Browser Local Storage persistence
- Responsive sidebar, dashboard cards, form and records table

## Project structure
```text
Student_Management_System_Final/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
├── screenshots/
├── README.md
├── GIT_COMMANDS.md
└── Project_Documentation.pdf
```

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Add a student and refresh the page to confirm Local Storage is working.

## Git and GitHub
See `GIT_COMMANDS.md` for the command sequence. Create a public GitHub repository and push this project.

## GitHub Pages
In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save. Wait for the published URL to appear. Test the live URL on desktop and mobile.

## Notes
- This is a front-end demonstration. Records are stored in the current browser only; Local Storage is not a shared online database.
- The `screenshots/` folder includes instructions for adding genuine screenshots of your running website before submission.
- Replace the sample student records with your own test data if your instructor requires it.
