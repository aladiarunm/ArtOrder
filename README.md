# 🎨 ArtOrder - Art Orders Management System

A secure, full-stack web application that streamlines the art commission process by connecting **Customers**, **Artists**, and **Administrators** through dedicated dashboards and role-based workflows. The platform simplifies commission management, order tracking, and communication while ensuring secure authentication and efficient administration.

---

## ✨ Features

- 🔐 **Role-Based Access Control**
  - Secure authentication and authorization using JWT.
  - Dedicated dashboards for Customers, Artists, and Admins.

- 👤 **Customer Portal**
  - Browse available artists.
  - Place custom art commission orders.
  - Track the status of ongoing commissions.
  - View order history.

- 🎨 **Artist Portal**
  - View assigned commission requests.
  - Accept and manage commissions.
  - Update order progress in real time.
  - Maintain a personalized dashboard.

- 🛡️ **Admin Dashboard**
  - Manage customers and artists.
  - Monitor all commission orders.
  - Reassign commissions when necessary.
  - Maintain complete system oversight.

- ⚡ **Secure Authentication**
  - JWT-based authentication.
  - Protected REST APIs.
  - Role-based authorization.

---

## 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| **Frontend** | React.js |
| **Backend** | Spring Boot |
| **Database** | MySQL |
| **Authentication** | JSON Web Token (JWT) |
| **API Testing** | Postman |
| **Build Tool** | Maven |

---

## 📁 Project Structure

```text
ArtOrder/
│
├── backend/          # Spring Boot REST API
│
├── frontend/         # React Application
│
└── README.md
```

---

# ⚙️ Local Setup & Installation

## Prerequisites

Make sure the following software is installed:

- Node.js (v18 or later recommended)
- npm
- Java JDK 17 (or later)
- Maven
- MySQL Server
- Git

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/aladiarunm/ArtOrder.git
cd ArtOrder
```

---

## 2️⃣ Database Configuration

Create a MySQL database.

```sql
CREATE DATABASE artorder;
```

Open the backend configuration file:

```text
backend/src/main/resources/application.properties
```

Update it with your MySQL credentials.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/artorder
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
```

---

## 3️⃣ Backend Setup (Spring Boot)

Navigate to the backend directory.

```bash
cd backend
```

Install dependencies and run the application.

```bash
mvn spring-boot:run
```

The backend server will start on:

```text
http://localhost:8080
```

---

## 4️⃣ Frontend Setup (React)

Open a new terminal.

Navigate to the frontend directory.

```bash
cd frontend
```

Install the required dependencies.

```bash
npm install
```

Start the React development server.

```bash
npm start
```

The frontend will start on:

```text
http://localhost:3000
```

---

# 🚀 Running the Application

Follow the steps below:

1. Start the MySQL server.
2. Create the `artorder` database.
3. Configure the MySQL credentials in `application.properties`.
4. Run the Spring Boot backend.
5. Run the React frontend.
6. Open your browser and visit:

```text
http://localhost:3000
```

---

## 👥 User Roles

### 👤 Customer

- Register/Login
- Browse artists
- Place commission orders
- Track order progress
- View previous orders

---

### 🎨 Artist

- Login
- View assigned commissions
- Update order status
- Manage commission workflow

---

### 🛡️ Administrator

- Login
- Manage Customers
- Manage Artists
- Monitor all orders
- Reassign commissions
- Maintain overall system administration

---

## 🔐 Authentication

ArtOrder uses **JWT (JSON Web Token)** for secure authentication.

Features include:

- User Login
- Role-Based Authorization
- Protected REST APIs
- Secure Token Validation

---

## 🧪 API Testing

The REST APIs can be tested using **Postman**.

Typical API modules include:

- Authentication
- Customer Management
- Artist Management
- Order Management
- Admin Operations

---

## 📌 Future Enhancements

- 💳 Online Payment Integration
- 📧 Email Notifications
- 💬 Real-Time Chat
- ⭐ Artist Ratings & Reviews
- 📱 Mobile Responsive UI
- ☁️ Cloud Deployment
- 📊 Analytics Dashboard

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Aladi Arun M**

GitHub: https://github.com/aladiarunm
