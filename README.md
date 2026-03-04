# ResumeBuilderPro ✨

> AI-powered resume builder with real-time preview, multiple templates, and instant export — built with React + Vite.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **🤖 AI-Powered Content** — Generate industry-tailored summaries, experience bullets, and project descriptions with one click
- **📄 Multiple Templates** — Choose from Modern Professional, Minimalist Clean, or Creative Bold layouts
- **👁️ Live Preview** — See your resume update in real-time as you type
- **📥 Export Options** — Download as PDF (Ctrl+P) or Word document
- **🎨 Custom Accent Colors** — Personalize your resume's color scheme
- **📱 Fully Responsive** — Works on desktop, tablet, and mobile
- **💾 Auto-Save** — Your progress is saved to localStorage automatically
- **🔔 Toast Notifications** — Beautiful, non-intrusive status feedback
- **✅ Form Validation** — Inline error states for email, phone, and required fields
- **🔗 Social Links** — LinkedIn and GitHub fields rendered on the resume
- **♿ Accessible** — ARIA labels, focus management, and semantic HTML throughout
- **🖨️ Clean Print CSS** — Only the resume prints, no app chrome

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/resume-builder-pro.git
cd resume-builder-pro

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🛠️ Tech Stack

| Layer       | Technology             |
|-------------|------------------------|
| Framework   | React 19               |
| Build Tool  | Vite 6                 |
| Icons       | Lucide React           |
| Styling     | Vanilla CSS (dark mode, glassmorphism) |
| Storage     | localStorage           |

## 📸 Screenshots

<!-- Add screenshots of your app here -->
<!-- ![Builder View](./screenshots/builder.png) -->
<!-- ![PDF Export](./screenshots/export.png) -->

## 📁 Project Structure

```
src/
├── components/
│   ├── ResumeBuilder.jsx   # Main builder layout & logic
│   ├── ResumeForm.jsx      # Form inputs with validation
│   ├── ResumePreview.jsx   # Live A4 resume preview
│   ├── ConfirmModal.jsx    # Styled confirmation dialog
│   ├── Toast.jsx           # Toast notification system
│   └── Dashboard.jsx       # Analytics dashboard view
├── App.jsx                 # App shell & navigation
├── main.jsx                # Entry point with ToastProvider
└── index.css               # Design system & responsive styles
```

## ⌨️ Keyboard Shortcuts

| Shortcut         | Action          |
|------------------|-----------------|
| `Ctrl+P` / `⌘+P`| Export as PDF   |

## 📄 License

MIT © 2026
