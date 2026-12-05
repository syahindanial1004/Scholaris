# Scholaris — Student Academic Portal

> **Course:** [ IMS566 Advanced Web Design Development and Content Management]  
> **Student Name:** [Muhammad Syahin Danial Bin Mohd Yusri]  
> **Student ID:** [ 2024849818]  
> **Academic Session:** [ 5 / 2026/2027]
> **Live Link:**[ https://www.google.com/url?sa=E&q=https%3A%2F%2Fsyahindanial1004.github.io%2FScholaris%2F]

---

## Project Overview

**Scholaris** is a responsive Student Academic Portal web application designed to demonstrate modern web interface architecture, client-side interactivity, meaningful data visualization, and structured content management principles. Students can sign in to review their cumulative academic performance, inspect enrolled courses and syllabi, track assessment deadlines, and browse organized study resources.

---

## Features Included

1. **Authentication Page (Login & Register)**
   - Simulated client-side authentication using hardcoded demo accounts and local account registration (`localStorage`).
   - Inline field validation and accessible error alerts for blank inputs, invalid email/Student ID formats, mismatched passwords, and incorrect credentials.
   - One-click **Fill Demo Credentials** helper for rapid evaluator testing.

2. **Responsive Navigation & Semantic Shell**
   - Consistent navigation linking **Dashboard**, **Courses & Grades**, **Assessments**, and **Study Resources**.
   - Fixed sidebar on desktop viewports (`>= 1024px`) and a collapsible slide-over navigation drawer on mobile viewports.
   - Dynamic page `<title>` updates and hash-based routing (`#/dashboard`, `#/courses`, `#/assessments`, `#/resources`) for seamless static hosting on GitHub Pages.
   - Structured semantic `<footer>` containing portal quick links and editable student/course metadata.

3. **Academic Dashboard**
   - Post-login summary featuring four aligned KPI cards (**Cumulative CGPA**, **Credits Earned**, **Active Courses**, and **Pending Assessments**).
   - Operational lists for **Upcoming Deadlines** (with quick submission toggle) and **Bookmarked Resources**.

4. **Interactive Data Visualization (Chart.js)**
   - **GPA & CGPA Trajectory** (Line + area chart comparing Semester GPA against Cumulative CGPA from Semester 1 to Semester 5).
   - **Current Semester Scores** (Bar chart comparing coursework attainment across active subjects with interactive tooltips).

5. **Data View Pages (3 Distinct Datasets)**
   - **Courses & Grades:** Searchable, semester-filterable dataset with a **Table / Grid** layout switcher and a **Course Syllabus & Modules** detail drawer.
   - **Assessments & Deadlines:** Filterable by status (`All`, `Pending`, `Submitted`, `Graded`), sortable by due date, weight, or priority, with live status toggles and an **Add Assessment** modal.
   - **Study Resources & Content Hub:** Content-managed catalog organized by resource category (`Lecture Notes`, `Lab Sheet`, `Past Paper`, `Reference`), course filter, keyword search, bookmarking, and a **Read Summary** modal.

---

## Instructions to Test Login

### Option A: Use Hardcoded Demo Credentials
1. Open the application in **Google Chrome** (or any modern browser).
2. On the **Sign In** tab, enter either demo account:
   - **Primary Student:**
     - **Student ID:** `2024849818` *(or Email: `muhammad.syahin@scholaris.edu`)*
     - **Password:** `ims566demo`
   - **Secondary Student:**
     - **Student ID:** `2024100992` *(or Email: `daniel.hakim@scholaris.edu`)*
     - **Password:** `student123`
   *(Tip: You can also click **Fill Demo Credentials** on the login panel and then press **Sign In**.)*
3. To test **error feedback**, enter an incorrect password (e.g., `wrongpass`) or submit empty fields to verify inline validation messages and the error alert banner.

### Option B: Test Account Registration
1. Switch to the **Register** tab on the authentication screen.
2. Fill in your Full Name, a new Student ID (6–15 alphanumeric characters), Email, Program, and matching Password (at least 6 characters).
3. Click **Create Account & Continue** to register locally and land directly on the Dashboard.

---

## Frameworks & Libraries Used

- **React 19** + **TypeScript** — Modular component architecture and strong type safety.
- **Tailwind CSS v4** — Utility-first responsive layout, typography scale, and clean editorial styling.
- **Chart.js** — Interactive GPA trajectory and course performance visualizations.
- **Lucide React** — Crisp UI affordance icons.
- **Vite** — Fast development server and optimized static production bundling.

---

## Running Locally & Deploying to GitHub Pages

### Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in Google Chrome.

### Build & Deploy to GitHub Pages
Because `vite.config.ts` uses `base: './'` and the app uses hash routing (`#/dashboard`), the compiled `dist/` folder works directly on GitHub Pages subpaths (`https://syahindanial1004.github.io/Scholaris/`):

```bash
npm run build
```
Publish the contents of `dist/` via GitHub Actions or push `dist/` to your `gh-pages` branch, then enable **Pages** in your GitHub repository settings.
