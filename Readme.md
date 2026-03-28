This project includes:

* User Authentication (Register / Login)
* JWT-based Authorization
* Role-based Admin Access
* CRUD APIs for items
* Swagger API Documentation
* Basic Frontend UI connected to backend APIs
* Scalability design notes

---

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Swagger

### Frontend

* Next.js
* React.js
* Axios
* Tailwind CSS

---


## Setup Instructions

### 1. Clone Repository

```bash
git clone <your-github-repo-link>
cd auth
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env` file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

Backend runs on:

```bash
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:3000
```

---

## Features

### Authentication APIs

* Register User
* Login User
* JWT Token Generation
* Protected Routes
* Admin Middleware

### CRUD APIs

* Create Item
* Get All Items
* Update Item
* Delete Item

### Frontend

* Login / Register UI
* Dashboard
* API Integration using Axios

---

## API Documentation

Swagger documentation available at:

```bash
http://localhost:5000/api-docs
```

Postman collection can also be imported for testing all endpoints.

---



### 4. Database Scaling

Use:

* MongoDB Atlas clustering



