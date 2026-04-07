## 💰 Banking Transaction System with Rollback

## 🚀 Overview

This project implements a banking transaction system using MongoDB transactions with full ACID compliance.

## 🧠 Features

* Atomic transactions using MongoDB sessions
* Rollback on failure
* Data consistency and integrity
* Transaction logging
* Error handling

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

## ⚙️ Setup Instructions

### 1. Install dependencies

```
npm install
```

### 2. Start MongoDB with replica set

```
mongod --replSet rs0
```

### 3. Initialize replica set

```
rs.initiate()
```

### 4. Start server

```
npm start
```

## 📌 API Endpoint

### Transfer Money

**POST** `/api/transfer`

### Request Body

```json
{
  "fromId": "AccountID1",
  "toId": "AccountID2",
  "amount": 500
}
```

## ✅ Output

* Successful transaction if balance is sufficient
* Rollback on failure
* Data consistency maintained

## 📷 Demo

(Add screenshots here)

## 👩‍💻 Author

**Suruchi**