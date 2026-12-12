<div align="center">

# 🔐 MERN Authentication System

### Secure email-OTP authentication, built end to end with the MERN stack

<br />

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-Open_the_App-4f46e5?style=for-the-badge)](https://mern-authentication-mrmq.vercel.app)

<br />

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Mailjet](https://img.shields.io/badge/Mailjet-FFA800?style=flat-square&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 🌐 Live Demo

**👉 [https://mern-authentication-mrmq.vercel.app](https://mern-authentication-mrmq.vercel.app)**

Try the full flow: register, receive a 5-digit OTP by email, verify your account, log in, and test the forgot-password link. Use a real email address you can access, because the OTP is delivered by email.

---

## 📖 About

A full-stack authentication system where users register with their email, verify the account with a 5-digit OTP, sign in with a secure cookie-based session, and recover a forgotten password through an emailed link.

Emails are delivered through **Mailjet**, data is stored in **MongoDB Atlas**, and both the frontend and the backend are deployed on **Vercel**.

## ✨ Features

| | Feature | Details |
| --- | --- | --- |
| ✉️ | **Email OTP verification** | 5-digit code sent by email, expires in 10 minutes |
| 📱 | **Phone validation** | Bangladeshi numbers only (`+8801XXXXXXXXX`) |
| 🛡️ | **Registration limit** | Maximum 3 unverified attempts per email per hour |
| 🍪 | **Secure sessions** | JWT stored in an `httpOnly` cookie |
| 🔑 | **Password recovery** | Emailed reset link that expires in 15 minutes |
| 🔒 | **Password security** | Hashed with bcrypt, reset tokens stored as SHA-256 hashes |
| 🚧 | **Protected routes** | Login persists after page refresh |
| ⚠️ | **Error handling** | Centralized error middleware on the backend |
| 📲 | **Responsive UI** | Mobile-friendly design with toast notifications |

## 🧰 Tech Stack

**Frontend**

- React (Vite)
- Tailwind CSS v4
- React Router
- Axios
- React Hot Toast
- Context API for authentication state

**Backend**

- Node.js and Express
- MongoDB Atlas with Mongoose
- JSON Web Token (jsonwebtoken)
- bcrypt
- Mailjet for transactional email
- cookie-parser, cors, dotenv

**Deployment**

- Vercel (frontend and backend)
- MongoDB Atlas (database)
- Mailjet (email delivery)

## 📁 Project Structure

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

## 🔌 API Endpoints

Base URL: `/api/v1/user`

| Method | Endpoint                 | Description                         | Auth required |
| ------ | ------------------------ | ----------------------------------- | :-----------: |
| POST   | `/register`              | Create an account and send an OTP   |      No       |
| POST   | `/otp-verification`      | Verify the OTP and log the user in  |      No       |
| POST   | `/login`                 | Log in with email and password      |      No       |
| GET    | `/logout`                | Log out and clear the cookie        |      Yes      |
| GET    | `/me`                    | Get the logged-in user              |      Yes      |
| POST   | `/password/forgot`       | Send a password reset link by email |      No       |
| PUT    | `/password/reset/:token` | Set a new password using the link   |      No       |

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A [Mailjet](https://www.mailjet.com) account with an API key, a secret key and a verified sender email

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

```env
PORT=3000
FRONTEND_URI=http://localhost:5173
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET_KEY=your_long_random_secret
JWT_EXPIRE=7d
COOKIE_EXPIRE=7
MAILJET_API_KEY=your_mailjet_api_key
MAILJET_SECRET_KEY=your_mailjet_secret_key
MAILJET_SENDER_EMAIL=your_verified_sender_email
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

```env
VITE_API_URL=http://localhost:3000/api/v1/user
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## ⚙️ Environment Variables

| Variable               | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `PORT`                 | Port the backend runs on                             |
| `FRONTEND_URI`         | Frontend URL, used for CORS and the reset email link |
| `MONGO_URI`            | MongoDB Atlas connection string                      |
| `JWT_SECRET_KEY`       | Secret used to sign the JWT                          |
| `JWT_EXPIRE`           | JWT lifetime, for example `7d`                       |
| `COOKIE_EXPIRE`        | Cookie lifetime in days                              |
| `MAILJET_API_KEY`      | Mailjet public API key                               |
| `MAILJET_SECRET_KEY`   | Mailjet secret key                                   |
| `MAILJET_SENDER_EMAIL` | Verified sender address used to send emails          |

> ⚠️ Never commit `config.env` or `.env` files to GitHub.

## ☁️ Deployment

1. **Database:** create a cluster on MongoDB Atlas and allow network access from Vercel under *Network Access*.
2. **Email:** verify a sender email in Mailjet and copy your API key and secret key.
3. **Backend:** deploy the `Server` folder to Vercel and add every backend environment variable in *Settings → Environment Variables*.
4. **Frontend:** deploy the `client` folder to Vercel and set `VITE_API_URL` to your deployed backend URL.
5. Set `FRONTEND_URI` in the backend to your deployed frontend URL, then redeploy.

## 🔄 How Authentication Works

1. The user registers. The backend creates an unverified account and emails a 5-digit OTP through Mailjet.
2. The user submits the OTP. The backend verifies it, marks the account as verified, and sets a JWT in an `httpOnly` cookie.
3. On every page load, the frontend calls `/me`. If the cookie is valid, the user stays logged in.
4. Protected pages check the logged-in state before rendering and redirect to the login page otherwise.
5. For a forgotten password, the backend emails a link containing a random token. Only the hash of the token is stored in the database.

## 🛣️ Possible Improvements

- Rate limiting on login, OTP and forgot-password routes
- Resend OTP option

## 👨‍💻 Author

**Habibullah Bahar**

[![GitHub](https://img.shields.io/badge/GitHub-Habibullah--Bahar-181717?style=flat-square&logo=github)](https://github.com/Habibullah-Bahar)

---

<div align="center">

⭐ If you found this project useful, consider giving it a star.

</div>