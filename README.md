# 🛡️ Unmaskr — AI-Powered Scam & Manipulation Detector

> **Unmask psychological manipulation, phishing attempts, and social engineering in real-time using Fine-Tuned Transformer Models & Rule-Boosted Heuristics.**

---

[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue?logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green?logo=nodedotjs)](https://expressjs.com/)
[![FastAPI](https://img.shields.io/badge/ML%20Service-FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![DistilBERT](https://img.shields.io/badge/Model-DistilBERT%20%2B%20PyTorch-red?logo=pytorch)](https://huggingface.co/docs/transformers/model_doc/distilbert)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📌 Overview

**Unmaskr** is a full-stack cybersecurity application designed to detect psychological manipulation in suspicious text messages, emails, phishing links, and social engineering attempts. By combining a **fine-tuned DistilBERT NLP model** with **semantic rule-boosting algorithms**, Unmaskr analyzes subtle coercive triggers—such as fake urgency, intimidation, reward traps, and authority impersonation—to calculate a precise risk score and detailed threat verdict.

---

## ✨ Key Features

- 🧠 **Hybrid Detection Engine**: Multi-label classification leveraging **DistilBERT** neural networks and semantic pattern matchers.
- 🎯 **Psychological Threat Breakdown**: Identifies specific manipulation vectors:
  - 🚨 **Urgency Pressure** *(e.g., "Act immediately or account will be closed")*
  - ⚠️ **Fear Tactics** *(e.g., "Legal action pending / account suspended")*
  - 🎁 **Reward Scams** *(e.g., "You won cash prize / claim bonus")*
  - 👑 **Authority Impersonation** *(e.g., "Bank Admin / IRS Notice")*
- 📊 **Real-Time Risk Scoring**: Generates a 0-100 Risk Score with Low, Moderate, or High risk verdicts and flagged indicators.
- 🔐 **Secure User Authentication**: Complete Auth system with OTP verification, JWT session tokens, and MongoDB user storage.
- 📜 **Scan History & Dashboard**: Track past scans, inspect threat reports, and analyze trends.

---

## 🏗️ System Architecture

```
                      ┌─────────────────────────────────┐
                      │    React + Vite Frontend        │
                      │    (Interactive Dashboard)      │
                      └────────────────┬────────────────┘
                                       │ HTTP / REST API
                                       ▼
                      ┌─────────────────────────────────┐
                      │    Node.js / Express Backend    │
                      │  (Auth, History, Rule Engine)   │
                      └────────┬───────────────┬────────┘
                               │               │
                     MongoDB   │               │ FastAPI REST
                   Database    │               │
                               ▼               ▼
                      ┌────────────────┐ ┌────────────────────────────────┐
                      │ User Records & │ │   Python ML Microservice       │
                      │  Scan Logs     │ │ (DistilBERT + Semantic Predict)│
                      └────────────────┘ └────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Component | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React 18, Vite, Lucide Icons, Axios, Modern CSS Modules |
| **Backend** | Node.js, Express, Mongoose, JWT, Nodemailer, Axios |
| **ML Microservice** | Python 3.10+, FastAPI, PyTorch, Transformers (DistilBERT), Scikit-Learn, Pandas |
| **Database** | MongoDB / MongoDB Atlas |

---

## 📁 Repository Structure

```
Unmaskr/
├── backend/                  # Express REST API Server
│   ├── models/               # MongoDB Mongoose Schemas (User, Scan, PendingUser)
│   ├── src/
│   │   ├── config/           # Database Connection
│   │   ├── controllers/      # Route logic for Auth, Scans, & Analysis
│   │   ├── routes/           # Express API endpoints
│   │   ├── services/         # Business logic
│   │   └── utils/            # Rule-boosted detector & Mailer utility
│   └── server.js             # Server entry point
├── frontend/                 # React SPA Dashboard
│   ├── src/
│   │   ├── components/       # Reusable UI Navbar & elements
│   │   ├── pages/            # Login, Register, VerifyOTP, Dashboard, Analyze
│   │   ├── services/         # Axios API client
│   │   └── styles/           # Global styles
│   └── vite.config.js
├── ml-service/               # Python NLP FastAPI Service
│   ├── app.py                # FastAPI endpoints & Model loading
│   ├── semantic_model.py     # Semantic scoring logic
│   ├── train.py              # DistilBERT fine-tuning script
│   └── prepare_data.py       # Dataset preprocessing
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18+`
- **Python**: `v3.10+`
- **MongoDB**: Local MongoDB server or MongoDB Atlas URI

---

### 1. ML Microservice Setup

```bash
cd ml-service
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate

pip install -r requirements.txt  # Or torch transformers fastapi uvicorn pandas
uvicorn app:app --port 8000 --reload
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/unmaskr
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

Start the backend:

```bash
npm run dev
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).
