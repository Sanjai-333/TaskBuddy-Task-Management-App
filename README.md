# TaskBuddy – React Task Management App

A responsive task manager built with React, Vite and CSS.

## Features
- Add, edit, delete and complete tasks
- Set task category, priority and optional due date
- Search tasks and filter by status/category
- Dashboard cards and completion progress tracker
- Saves tasks in browser Local Storage
- Responsive layout for desktop and mobile

## Requirements
- Node.js (LTS recommended)
- Visual Studio Code

## Run in VS Code
1. Extract the ZIP file.
2. Open the extracted `TaskBuddy` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production
```bash
npm run build
npm run preview
```

Tasks are stored in the current browser using Local Storage. Clearing browser site data will clear saved tasks.
