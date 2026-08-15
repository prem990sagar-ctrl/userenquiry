# User Enquiry Form

A full-stack web application that allows users to submit enquiries through a simple and user-friendly form. The project uses **React.js** for the frontend and **Node.js, Express.js, and MongoDB** for the backend.

## 🚀 Features

* User enquiry submission form
* Collects user information and enquiry details
* React-based responsive frontend
* REST API using Express.js
* Backend server using Node.js
* MongoDB database integration
* Form data stored securely in the database
* Client and server separated into different folders
* Environment variables used for sensitive configuration

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML
* CSS
* Tailwind CSS
* Vite

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* REST API

## 📁 Project Structure

```text
userenquiry/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
├── server/
│   ├── App/
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Open the project

```bash
cd userenquiry
```

### 3. Install frontend dependencies

```bash
cd client
npm install
```

### 4. Install backend dependencies

Open another terminal and run:

```bash
cd server
npm install
```

## 🔐 Environment Variables

Create a `.env` file inside the `server` folder.

Add your required environment variables, for example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not upload your `.env` file to GitHub.

Make sure your `.gitignore` contains:

```gitignore
node_modules/
.env
```

## ▶️ Running the Project

### Start the Backend

From the `server` folder:

```bash
node index.js
```

The backend server will start on the configured port.

### Start the Frontend

From the `client` folder:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to use the application.

## 🔄 How It Works

```text
User
  ↓
Enquiry Form
  ↓
React Frontend
  ↓
Express REST API
  ↓
Node.js Backend
  ↓
MongoDB
  ↓
Enquiry Stored
```

## 📌 Future Improvements

* Admin dashboard for viewing enquiries
* User authentication
* Edit and delete enquiry functionality
* Form validation
* Email notifications
* Search and filter enquiries
* Pagination
* Deployment to a cloud platform

## 👨‍💻 Author

**Prem Sagar**

A full-stack project built for learning and practicing modern web development technologies.
