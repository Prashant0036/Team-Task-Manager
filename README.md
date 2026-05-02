# Team Task Manager

A full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS. It allows teams to create projects, assign tasks, and track their progress through a role-based access system.

## 🚀 Features

- **Authentication System**: Secure signup and login with JWT and bcrypt.
- **Role-Based Access Control**:
  - **Admins** can create projects and assign tasks to members.
  - **Members** can view their assigned tasks and update the task status.
- **Dashboard**: A quick overview of total tasks, completed, in-progress, and overdue metrics.
- **Projects & Tasks Management**: Fully functional views to interact with projects and tasks interactively.
- **Responsive UI**: Built with React and Tailwind CSS for a modern, mobile-friendly interface.

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, React Router, Axios, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18+)
- npm
- MongoDB URI (if running a remote cluster like MongoDB Atlas)

## 🏃‍♂️ Running Locally

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Environment Setup**
   Create a `.env` file in the root directory and add the following:
   ```env
   DB_URI="mongodb+srv://<your-username>:<your-password>@cluster.mongodb.net/"
   JWT_SECRET_KEY="your_super_secret_jwt_key"
   PORT=5000
   ```

3. **Install Dependencies**
   Run the following command in the root folder to install dependencies for both the backend and frontend:
   ```bash
   npm run install
   ```

4. **Start Development Servers**
   Open two terminals:
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   # Make sure you have nodemon installed globally or in backend package.json scripts
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

## 🌐 Deployment to Railway

This repository is structured for a seamless 1-click deployment on Railway using a single Node service that serves the React frontend statically.

1. Create a new project on [Railway.app](https://railway.app/).
2. Select **Deploy from GitHub repo** and connect your repository.
3. Once linked, go to the **Variables** tab on Railway and add your environment variables (`DB_URI`, `JWT_SECRET_KEY`).
4. Railway will automatically:
   - Detect the `package.json` at the root.
   - Run `npm install` (customized to install frontend and backend).
   - Run `npm run build` (builds the React frontend).
   - Run `npm start` (starts the Express server, exposing the API and serving the React build).

## 🔒 Default Role Access

- Upon first registration, you can choose to be an **Admin** or a **Member**.
- **Admin**: Has full privileges to create projects and assign tasks.
- **Member**: Can only view tasks assigned to them and update their status (Todo -> In Progress -> Completed).
