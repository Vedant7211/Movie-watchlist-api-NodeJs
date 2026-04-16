# 🎬 Movie Watchlist Backend API

A RESTful backend API built with Node.js, Express, and Prisma for managing a personal movie watchlist. Users can authenticate, add movies to a shared database, and maintain their own tailored watchlists with statuses, ratings, and personal notes.

## ✨ Features

- **User Authentication**: Secure registration and login using JWT (JSON Web Tokens) and password hashing with `bcryptjs`.
- **Movie Management**: Create and browse a shared database of movies.
- **Personalized Watchlists**:
  - Add movies to your personal watchlist quickly.
  - Track your viewing status (`PLANNED`, `WATCHING`, `COMPLETED`, `DROPPED`).
  - Rate movies out of 10.
  - Add personal notes for each movie.
  - Update or remove watchlist entries as needed.
- **Robust Validation**: API requests are strictly validated using `Zod` schemas before hitting the database.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- A running instance of PostgreSQL

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd random-backend-practice-2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory. **Ensure you never commit this file to version control.**
   
   Here is a safe template you can copy, replacing the values with your local/testing database credentials:
   ```env
   # .env
   PORT=3001
   
   # Replace with your actual Postgres database URL
   DATABASE_URL="postgresql://username:password@localhost:5432/moviedb?schema=public"
   
   # Use a strong, random string for your JWT secret
   JWT_SECRET="your_super_secret_jwt_placeholder_key"
   ```

4. **Initialize the Database**
   Run the Prisma migrations to set up your PostgreSQL tables:
   ```bash
   npx prisma migrate dev
   ```

5. **(Optional) Seed initial data**
   You can populate the database with some initial seed movie data:
   ```bash
   npm run seed:movies
   ```

6. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The backend will start running on `http://localhost:3001` (or whichever port is defined in your `.env`).

## 📡 API Endpoints Overview

| Resource | Endpoint | Method | Protected? | Description |
|---|---|---|---|---|
| **Auth** | `/auth/register` | `POST` | No | Register a new user account |
| **Auth** | `/auth/login` | `POST` | No | Authenticate user and receive a JWT |
| **Auth** | `/auth/logout` | `POST` | Yes | Logout user (clear token) |
| **Movies** | `/movies` | `GET` | Yes/No | Fetch available movies |
| **Movies** | `/movies` | `POST` | Yes | Create a new movie in the DB |
| **Watchlist** | `/watchlist` | `POST` | Yes | Add a movie to the user's watchlist |
| **Watchlist** | `/watchlist/:id` | `PUT` | Yes | Update a watchlist item (status, rating, notes) |
| **Watchlist** | `/watchlist/:id` | `DELETE`| Yes | Remove an item from the watchlist |

## 🛡️ Security

Wait, before deploying to a public repository, ensure that you have added your `.env` file to your `.gitignore`. Real API keys, JWT secrets, and database credentials should never be published publicly.
