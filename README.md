# 🚗 Smart Parking Lot System

## 📌 Objective
Design a backend system to manage parking efficiently.

---

## ⚙️ Features
- Automatic parking spot allocation
- Entry & exit tracking
- Fee calculation
- Real-time availability

---

## 🧠 System Design

### Entities
- Vehicle
- Parking Spot
- Ticket
- Parking Lot

---

## 🗄️ Data Model

Vehicle:
- number
- type

ParkingSpot:
- id
- type
- isOccupied

Ticket:
- id
- vehicle
- spot
- entryTime
- exitTime
- fee

---

## ⚙️ APIs

### 1. Park Vehicle
POST /api/park

{
"number": "KA01AB1234",
"type": "CAR"
}


---

### 2. Exit Vehicle
POST /api/exit

{
"ticketId": "xxxx"
}


---

## 💰 Fee Logic
- BIKE: ₹10/hr
- CAR: ₹20/hr
- TRUCK: ₹30/hr

---

## ⚡ Concurrency Handling
- In-memory Map used
- Atomic operations on parking

---

## 🚀 How to Run

```bash
npm install
npm start
📦 Tech Stack
Node.js
Express.js
✅ Future Improvements
Database integration
Multi-floor support
Reservation system

---

# ✅ 4. HOW TO SUBMIT (IMPORTANT)

1. Create GitHub repo  
2. Upload all files  
3. Run:
```bash
git init
git add .
git commit -m "Smart Parking System"
git branch -M main
git remote add origin <your_repo_link>
git push -u origin main