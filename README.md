# MERN Authentication System (Email OTP)

A full-stack authentication system built with the MERN stack. Users register with their email, verify the account with a 5-digit OTP sent by email, log in with a secure cookie-based session, and can reset a forgotten password through an email link.

## Features

- Registration with email OTP verification (code expires in 10 minutes)
- Bangladeshi phone number validation (`+8801XXXXXXXXX`)
- Limit of 3 unverified registration attempts per email per hour
- Login and logout using a JWT stored in an `httpOnly` cookie
- Forgot password and reset password through an emailed link (link expires in 15 minutes)
- Passwords hashed with bcrypt, reset tokens stored as SHA-256 hashes
- Protected routes on the frontend with persistent login after page refresh
- Centralized error handling on the backend
- Responsive UI with toast notifications

## Tech Stack

**Frontend**

- React (Vite)
- Tailwind CSS v4
- React Router
- Axios
- React Hot Toast
- Context API for authentication state

**Backend**

- Node.js and Express
- MongoDB with Mongoose
- JSON Web Token (jsonwebtoken)
- bcrypt
- Nodemailer
- cookie-parser, cors, dotenv

## Project Structure

```
MERN-Authentication-Email-OTP/
├── Server/
│   ├── controllers/
│   │   └── userController.js
│   ├── database/
│   │   └── dbconnection.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── catchAsyncError.js
│   │   └── ErrorMiddleware.js
│   ├── models/
│   │   └── userModel.js
│   ├── routes/
│   │   └── userRouter.js
│   ├── utils/
│   │   ├── sendEmail.js
│   │   └── sendToken.js
│   ├── app.js
│   ├── server.js
│   └── config.env.example
└── client/
    ├── public/
    └── src/
        ├── api/
        ├── components/
        ├── context/
        └── pages/
```

## API Endpoints

Base URL: `/api/v1/user`

| Method | Endpoint              | Description                          | Auth required |
| ------ | --------------------- | ------------------------------------ | ------------- |
| POST   | `/register`           | Create an account and send an OTP    | No            |
| POST   | `/otp-verification`   | Verify the OTP and log the user in   | No            |
| POST   | `/login`              | Log in with email and password       | No            |
| GET    | `/logout`             | Log out and clear the cookie         | Yes           |
| GET    | `/me`                 | Get the logged-in user               | Yes           |
| POST   | `/password/forgot`    | Send a password reset link by email  | No            |
| PUT    | `/password/reset/:token` | Set a new password using the link | No            |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- A MongoDB database (local or MongoDB Atlas)
- An email account with SMTP access (for Gmail, use an app password)

### 1. Clone the repository

```bash
git clone https://github.com/Habibullah-Bahar/MERN-Authentication-Email-OTP.git
cd MERN-Authentication-Email-OTP
```

### 2. Set up the backend

```bash
cd Server
npm install
```

Create a `config.env` file inside the `Server` folder. Use `config.env.example` as a guide:

```
PORT=3000
FRONTEND_URI=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_long_random_secret
JWT_EXPIRE=7d
COOKIE_EXPIRE=7
SMTP_HOST=smtp.gmail.com
SMTP_SERVICE=gmail
SMTP_PORT=465
SMTP_MAIL=your_email@gmail.com
SMTP_PASSWORD=your_email_app_password
```

Start the server:

```bash
npm run dev
```

### 3. Set up the frontend

Open a new terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```
VITE_API_URL=http://localhost:3000/api/v1/user
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Environment Variables

| Variable          | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `PORT`            | Port the backend runs on                              |
| `FRONTEND_URI`    | Frontend URL, used for CORS and the reset email link  |
| `MONGO_URI`       | MongoDB connection string                             |
| `JWT_SECRET_KEY`  | Secret used to sign the JWT                           |
| `JWT_EXPIRE`      | JWT lifetime, for example `7d`                        |
| `COOKIE_EXPIRE`   | Cookie lifetime in days                               |
| `SMTP_HOST`       | SMTP server host                                      |
| `SMTP_SERVICE`    | Email service name, for example `gmail`               |
| `SMTP_PORT`       | SMTP port                                             |
| `SMTP_MAIL`       | Email address used to send mail                       |
| `SMTP_PASSWORD`   | Password or app password for that email account       |

Never commit `config.env` or `.env` files to GitHub.

## How Authentication Works

1. The user registers. The backend creates an unverified account and emails a 5-digit OTP.
2. The user submits the OTP. The backend verifies it, marks the account as verified, and sets a JWT in an `httpOnly` cookie.
3. On every page load, the frontend calls `/me`. If the cookie is valid, the user stays logged in.
4. Protected pages check the logged-in state before rendering and redirect to the login page otherwise.
5. For a forgotten password, the backend emails a link containing a random token. Only the hash of the token is stored in the database.

## Possible Improvements

- Rate limiting on login, OTP and forgot-password routes
- Resend OTP option
- Deployment with a live demo link

## Author

**Habibullah Bahar**

- GitHub: [Habibullah-Bahar](https://github.com/Habibullah-Bahar)