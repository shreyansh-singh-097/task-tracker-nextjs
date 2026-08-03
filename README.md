Deployed link : https://task-tracker-nextjs-six.vercel.app/

# 📝 Task Tracker Web Application

A modern, responsive, and minimalistic Task Tracker built with **Next.js (App Router)**, **React Hooks**, and **Tailwind CSS**. This application helps users manage daily tasks efficiently with status filters, priority badges, state persistence using `localStorage`, and interactive task statistics.

---

## 🔗 Live Demo & Links

* **Live Deployment:** [Insert Your Vercel Link Here]
* **GitHub Repository:** [https://github.com/shreyansh-singh-097/task-tracker-nextjs](https://github.com/shreyansh-singh-097/task-tracker-nextjs)

---

## ✨ Features

* ➕ **Add New Tasks:** Easily create tasks with a title, optional description, and priority level.
* 🏷️ **Priority Badges:** Assign priority levels—**High** (Light Red), **Medium** (Light Yellow), and **Low** (Light Green).
* 🔄 **Status Management:** Toggle tasks between *Pending* and *Completed* state with a single click.
* 🗑️ **Delete Tasks:** Remove individual tasks seamlessly.
* 📊 **Task Statistics Dashboard:** Live metrics showing **Total Tasks**, **Completed Tasks**, and **Pending Tasks**.
* 🎯 **Smart Filtering:** Filter tasks instantly by status: **All**, **Pending**, or **Completed**.
* 💾 **Data Persistence:** Automatically saves all task data to `localStorage` so tasks remain intact after page refreshes.
* 📱 **Fully Responsive UI:** Designed for smooth viewing on Mobile, Tablet, and Desktop screens.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** Next.js (App Router)
* **Frontend Library:** React (Hooks: `useState`, `useEffect`)
* **Styling:** Tailwind CSS (Clean, minimal, student-friendly UI)
* **Storage:** Browser `localStorage`

### 📂 Component Breakdown

```text
app/
├── components/
│   ├── Header.jsx          # Top navigation header & branding
│   ├── TaskStats.jsx       # Real-time counter metrics (Total, Pending, Completed)
│   ├── TaskForm.jsx        # Input form to create tasks with priority selection
│   ├── FilterButtons.jsx   # Status filter tabs (All / Pending / Completed)
│   ├── TaskList.jsx        # Container component to render list or empty state
│   └── TaskCard.jsx        # Individual task item displaying status, badge, delete option
├── page.js                 # Main dashboard layout managing root state & LocalStorage
└── globals.css             # Global Tailwind styling rules
