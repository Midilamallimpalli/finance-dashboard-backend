# 💰 Finance Dashboard Backend

## 📌 Project Overview

This project is a backend system for a Finance Dashboard that allows users to manage financial records based on their roles. It supports user authentication, role-based access control, financial data management, and dashboard analytics.

The system is designed with a focus on clean architecture, scalability, and maintainability.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* User registration and login using JWT
* Secure password hashing using bcrypt
* Role-based access control (RBAC)

### 👥 User Management

* Admin can view all users
* Admin can update user roles and status
* Roles supported:

  * **Viewer** → Read-only access
  * **Analyst** → View records and dashboard insights
  * **Admin** → Full access (CRUD + user management)

---

### 💰 Financial Records Management

* Create financial records
* View all records
* Update records
* Delete records
* Filtering:

  * By type (income / expense)
  * By category
  * By date range
* Pagination support

---

### 📊 Dashboard APIs

* Total income
* Total expenses
* Net balance
* Category-wise totals

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Authentication:** JSON Web Tokens (JWT)
* **Password Security:** bcrypt.js

---

## 📂 Project Structure

```
finance-dashboard/
│
├── config/
├── controllers/
├── middleware/
├── routes/
├── .env
├── app.js
└── server.js
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone <your-repo-link>
cd finance-dashboard
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Configure Environment Variables

Create `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=finance_db
JWT_SECRET=secretkey
```

---

### 4. Setup Database

Run the following SQL:

```sql
CREATE DATABASE finance_db;
USE finance_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('viewer','analyst','admin') DEFAULT 'viewer',
  status ENUM('active','inactive') DEFAULT 'active'
);

CREATE TABLE records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  amount DECIMAL(10,2),
  type ENUM('income','expense'),
  category VARCHAR(100),
  date DATE,
  notes TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

### 5. Run the Server

```
npx nodemon server.js
```

Server will run at:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### 🔑 Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

---

### 👥 Users (Admin Only)

* `GET /api/users`
* `PUT /api/users/:id`

---

### 💰 Records

* `POST /api/records` (Admin)
* `GET /api/records` (All users)
* `PUT /api/records/:id` (Admin)
* `DELETE /api/records/:id` (Admin)

---

### 📊 Dashboard

* `GET /api/dashboard/summary`
* `GET /api/dashboard/category`

---

## 🔐 Role-Based Access Control

| Role    | Permissions                |
| ------- | -------------------------- |
| Viewer  | View dashboard only        |
| Analyst | View records + dashboard   |
| Admin   | Full access (CRUD + users) |

---

## 🧪 Testing

Use **Postman**:

1. Register a user
2. Login → get token
3. Use Bearer Token for protected APIs
4. Test records and dashboard endpoints

---

## ⚠️ Assumptions

* Only Admin can modify records and users
* JWT is used for authentication
* MySQL is used as the primary database
* Basic validation is implemented

---

## 🌟 Future Improvements

* Add frontend dashboard (React)
* Implement refresh tokens
* Add Swagger API documentation
* Add unit & integration tests
* Implement soft delete
* Add advanced analytics (monthly trends)

---

## 👨‍💻 Author

**Mallimpalli Midila**

---

## 📌 Conclusion

This project demonstrates backend development skills including API design, database modeling, authentication, access control, and data processing for analytics.

---
