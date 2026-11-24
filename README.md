# 📊 LoanManager

![GitHub stars](https://img.shields.io/github/stars/AnKiT-GaRG2/LoanManager?style=social)
![GitHub forks](https://img.shields.io/github/forks/AnKiT-GaRG2/LoanManager?style=social)
![Tech](https://img.shields.io/badge/Tech-React%20%7C%20Node.js%20%7C%20MongoDB-green)

A **Professional Loan Management Platform** that simplifies loan tracking, EMI calculations, and borrower management.  
Perfect for individuals, small businesses, and financial professionals.

🌐 **Live Demo**: [LoanManager App](https://loan-manager-six.vercel.app)  

---

## 🚀 Features

- ✅ **EMI Calculator** – Smart & quick EMI calculations  
- ✅ **Loan Tracking** – Track active & completed loans  
- ✅ **Payment History & Schedule** – View upcoming EMIs & past transactions  
- ✅ **Lending Records** – Manage borrower data efficiently  
- ✅ **Payment Analytics** – Visual representation of loan stats  
- ✅ **AI Chat Assistant** – Integrated loan assistant for user queries  
- ✅ **Secure Authentication** – Sign up & manage your personal loans  

---

## 🛠️ Tech Stack

**Frontend:**  
- React (TypeScript)  
- Tailwind CSS + ShadCN/UI Components  
- Vite (development server)

**Backend:**  
- Node.js + Express.js  
- MongoDB (Mongoose ODM)  

**Deployment:**  
- **Frontend**: Vercel  
- **Backend**: Render / Railway  

---

## 📂 Project Structure

```
LoanManager/
│
├── frontend/         # React + Tailwind frontend
│   ├── src/
│   └── ...
│
├── backend/          # Node.js + Express backend
│   ├── server.js
│   └── models/
│
└── README.md         # Project documentation
```

---

## ⚙️ Installation & Setup

### **1. Clone the Repository**

```bash
git clone https://github.com/AnKiT-GaRG2/LoanManager.git
cd LoanManager
```

### **2. Backend Setup**

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder and add:

```
Mongo_URL=your_mongodb_connection_string
PORT=5000
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

(See `backend/.env.example`.)

Start the backend server:

```bash
node server.js
# OR for development
npx nodemon server.js
```

### **3. Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env` (see `frontend/.env.example`):

```
VITE_BACKEND_URL=http://localhost:5000
VITE_API_BASE_URL=http://localhost:5000
```

The React app should now run on `http://localhost:8080/`.

---

## 📸 Screenshots

### **Landing Page**
![Landing Page](./screenshots/Screenshot1.png)

### **Dashboard Overview**
![Dashboard](./screenshots/Screenshot2.png)

### **EMI Calculator & Loan Assistant**
![EMI Calculator](./screenshots/Screenshot3.png)

---

## 🌐 Deployment

- **Frontend**: [Vercel](https://vercel.com/)  
- **Backend**: [Render](https://render.com/) or [Railway](https://railway.app/)  

---

## 🤝 Contributing

Contributions are welcome!  

1. Fork the repo  
2. Create a new branch (`feature/new-feature`)  
3. Commit your changes  
4. Open a Pull Request  

---

## 📧 Contact

**Ankit Garg**  
📩 anki88520@gmail.com
⭐ If you like this project, don’t forget to give it a star!

