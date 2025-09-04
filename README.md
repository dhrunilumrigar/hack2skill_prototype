# 📊 SEBI Prototype – Hackathon Submission 🚀

This project is our **SEBI Hackathon prototype** to monitor **broker health**, **investor margins**, and **investor complaints** in real-time.  
It demonstrates how SEBI can ensure **early risk detection**, **investor protection**, and **transparent grievance redressal**.

---

## ⚙️ Installation & Run

### 🟢 Backend (FastAPI)
```bash
cd backend   # or project root if main.py is here
python -m venv venv
venv\Scripts\activate   # (on Windows)
pip install -r requirements.txt
uvicorn main:app --reload
Backend runs at → http://127.0.0.1:8000

Swagger Docs → http://127.0.0.1:8000/docs

🔵 Frontend (React + Vite)
bash
Copy code
cd frontend
npm install
npm run dev
Frontend runs at → http://localhost:5173

🚀 Demo Script (Step by Step)
🎬 Opening:
"This is our SEBI prototype to monitor broker health, investor margins, and complaints in real-time."

✅ Step 1: Safe Case
POST → /broker

json
Copy code
{
  "equity": 12000000,
  "reserves": 3000000,
  "losses": 1000000,
  "intangibles": 500000,
  "liabilities": 2000000
}
Response →

json
Copy code
{ "networth": 12500000, "status": "Safe" }
Frontend → Broker Health tab → ✅ Green Safe.

⚠️ Step 2: Warning Case
POST → /broker

json
Copy code
{
  "equity": 9000000,
  "reserves": 2000000,
  "losses": 1000000,
  "intangibles": 200000,
  "liabilities": 1200000
}
Response →

json
Copy code
{ "networth": 9600000, "status": "Warning" }
Frontend → Broker Health tab → ⚠️ Yellow Warning.

❌ Step 3: Breach Case
POST → /broker

json
Copy code
{
  "equity": 6000000,
  "reserves": 1000000,
  "losses": 2000000,
  "intangibles": 500000,
  "liabilities": 2500000
}
Response →

json
Copy code
{ "networth": 7000000, "status": "Breach" }
Frontend → Broker Health tab → ❌ Red Breach.

📊 Step 4: Margin Monitoring
Frontend → Margin Monitor tab.
Shows Safe vs At Risk clients.

📝 Step 5: Investor Complaints
Switch Role → Investor.

Submit complaint (e.g., "Delay in withdrawal").

Appears instantly in Complaints list.

✨ Features
✅ Broker Health Monitoring – Detect Safe, Warning, Breach early.

✅ Margin Monitoring – Track client margin safety.

✅ Investor Complaints Dashboard – File and view complaints transparently.

✅ Role-based View – Broker / Investor / SEBI modes.

🏗️ Tech Stack
Frontend: React + Vite + Tailwind + ShadCN UI + Axios

Backend: FastAPI (Python)

Database: In-memory (for prototype)

Tools: Git, GitHub, Swagger, Lucide-react icons

🎯 Impact
SEBI can detect risk before crises.

Investors stay protected via margin monitoring & complaints.

Brokers get transparency on compliance health.

