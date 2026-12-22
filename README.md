# College Information Management System (IMS)

A full-stack web application built to streamline **Continuous Internal Evaluation (CIE)** tracking and academic record management for colleges. It provides a structured way for students and faculty to manage internal marks, subjects, and evaluation data in one place.

---

## Problem & Solution
* **Problem:** Managing Continuous Internal Evaluation (CIE) marks and student records across spreadsheets or manual registers is error-prone and time-consuming.
* **Solution:** Built a centralized web-based Information Management System with secure authentication and a relational database to store, update, and track evaluation records cleanly.

---

## Tech Stack
* **Frontend:** React.js
* **Backend:** Node.js (Express.js)
* **Database:** MySQL
* **Authentication:** Firebase Authentication

---

## Key Features
* **User Authentication:** Secure login and access control powered by Firebase Authentication.
* **CIE Tracking:** Record, update, and view Continuous Internal Evaluation marks across subjects and semesters.
* **Relational Data Storage:** Structured MySQL schema for managing students, subjects, and evaluation entries.
* **Responsive Interface:** Clean React.js UI for smooth navigation and data entry.

---

## How to Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/College-IMS.git
cd College-IMS

# 2. Install backend dependencies and start the server
cd backend
npm install
npm start

# 3. In a new terminal, install frontend dependencies and start React
cd frontend
npm install
npm start
