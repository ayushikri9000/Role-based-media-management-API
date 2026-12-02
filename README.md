# Role-Based API Management – Spotify Backend Clone

A backend application inspired by Spotify that implements role-based authentication and music management functionality. It provides separate access for users and artists, allowing authenticated users to interact with music-related resources through RESTful APIs.

## Tech Stack

- **Node.js** – JavaScript runtime environment
- **Express.js** – Backend framework for building REST APIs
- **MongoDB** – NoSQL database for storing application data
- **Mongoose** – MongoDB object modeling
- **JWT (JSON Web Token)** – Authentication and secure token-based access
- **Bcrypt** – Password hashing and security

## Features

- **Role-Based Authentication:** Separate authentication and access for users and artists.
- **User Management:** User registration and login functionality.
- **Artist Management:** Artist registration and authentication.
- **Secure Password Handling:** Passwords are hashed using bcrypt.
- **JWT Authentication:** Token-based authentication for protected routes.
- **RESTful APIs:** Structured API endpoints for managing music-related resources.
- **Album Management:** APIs for handling album-related operations.
- **Music Management:** APIs for managing music-related data.

## Project Structure

```text
project/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── db.js
├── server.js
├── package.json
└── .gitignore
```

## Installation & Setup

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Navigate to the project directory:

```bash
cd project
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the development server:

```bash
npm start
```

## Authentication & Authorization

- Users and artists have separate roles.
- Passwords are securely hashed before being stored.
- JWT is used to authenticate users.
- Protected routes restrict access to authorized users based on their roles.

## Learning Outcomes

- Building RESTful APIs using Node.js and Express.js.
- Implementing role-based authentication and authorization.
- Working with MongoDB and Mongoose.
- Understanding JWT-based authentication.
- Implementing password hashing with bcrypt.
- Organizing backend applications using MVC architecture.

## Author

**Ayushi Kumari**
