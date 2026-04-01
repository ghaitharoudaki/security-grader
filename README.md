# 🔐 Security Header Grader

A full-stack web tool that analyzes any website's HTTP security headers and returns a grade from **A+ to F**, along with a detailed breakdown of what's present, what's missing, and why it matters.

![Tech Stack](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 🌐 Live Demo

🔗 **[Try it here](https://security-grader-client.vercel.app/)**

---


## 🛡️ What It Checks

| Header | Why It Matters | Points |
|---|---|---|
| `Strict-Transport-Security` | Forces HTTPS connections | 20 |
| `Content-Security-Policy` | Controls which resources can load | 25 |
| `X-Frame-Options` | Prevents clickjacking via iframes | 15 |
| `X-Content-Type-Options` | Stops MIME type sniffing | 15 |
| `Referrer-Policy` | Controls referrer info sent with requests | 10 |
| `Permissions-Policy` | Controls access to browser features | 15 |

### Grading Scale

| Score | Grade |
|---|---|
| 90–100 | A+ |
| 80–89 | A |
| 70–79 | B |
| 55–69 | C |
| 40–54 | D |
| 0–39 | F |

---

## 🧰 Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS

**Backend**
- Node.js
- Express

**Deployment**
- Frontend → Vercel
- Backend → Railway

---

## 🚀 Running Locally

### Prerequisites
- Node.js v18+
- npm

### 1. Clone the repo

```bash
git clone https://github.com/ghaitharoudaki/security-grader.git
cd security-grader
```

### 2. Start the backend

```bash
cd server
npm install
node index.js
```

Server runs on `http://localhost:3001`

### 3. Start the frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4. Use the app

Open `http://localhost:5173` in your browser, enter any URL (e.g. `google.com`) and hit **Grade it**.

---

## 📁 Project Structure

```
security-grader/
├── client/          # React frontend (Vite + Tailwind)
│   └── src/
│       └── App.jsx  # Main UI component
└── server/          # Express backend
    └── index.js     # API + grading engine
```

---

## 🔮 Planned Features

- [ ] Side-by-side comparison of two websites
- [ ] Shareable report card links
- [ ] Suggestions on how to fix each missing header
- [ ] Historical grading — track a site's score over time

---

## 👤 Author

**Ghaith Aroudaki**
- LinkedIn: [linkedin.com/in/ghaitharoudaki](https://linkedin.com/in/ghaith-aroudaki)
- GitHub: [@ghaitharoudaki](https://github.com/ghaitharoudaki)

---

## 📄 License

MIT