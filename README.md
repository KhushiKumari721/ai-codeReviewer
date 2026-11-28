# 🤖 AI Code Reviewer

An intelligent, full-stack **AI-powered Code Review Web Application** built with **React**, **Node.js**, **Express**, and **Google Gemini API**. It analyzes code in real time, detects potential bugs, and provides clean, actionable suggestions to improve code quality and performance.

---

## ✨ Features
- **Instant AI Code Analysis:** Get detailed feedback on syntax, logic, security, and best practices.
- **Interactive Code Editor:** Built-in syntax highlighting using PrismJS for a smooth coding experience.
- **Formatted Markdown Output:** Clean, readable review results with highlighted code blocks.
- **Modern Dark UI:** Distraction-free split-screen interface for writing code and viewing reviews side by side.

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, PrismJS, React Markdown, Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **AI Integration:** Google Gemini API

---

## 📂 Project Structure
```text
ai-codeReviewer/
├── backend/          # Express server & Gemini AI service
├── frontend/         # React + Vite user interface
└── .gitignore        # Ignored files (node_modules, .env)
```

---

## 🚀 Getting Started (Run Locally)

### 1. Clone the repository
```bash
git clone https://github.com
cd ai-codeReviewer
```

### 2. Setup Backend
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend` folder and add your Gemini API key:
```env
GOOGLE_GEMINI_KEY=your_api_key_here
```
Start the backend server:
```bash
npx nodemon
```

### 3. Setup Frontend
Open a new terminal and run:
```bash
cd frontend
npm install
npm run dev
```

---

## 👩‍💻 Author
**Khushi Kumari**  
GitHub: [@KhushiKumari721](https://github.com)
