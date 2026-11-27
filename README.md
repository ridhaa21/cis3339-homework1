# CIS 3339 Homework 1: Student Management System

## Project Overview

This project is a full-stack Student Management System built using Vue 3, Express.js, and MongoDB.

The application allows users to manage student records, courses, and student enrollments through a responsive web interface.

## Technologies Used

- **Frontend:** Vue 3, JavaScript, HTML, CSS
- **Frontend Build Tool:** Vite
- **Routing:** Vue Router
- **State Management:** Pinia
- **Backend:** Node.js and Express.js
- **Database:** MongoDB Community Edition
- **ODM:** Mongoose

## Features

### Student Management
- Add students with a name, student ID, phone number, and ZIP code.
- Search for students by name.
- View student records.
- Delete student records.
- Prevent duplicate student IDs.

### Course Management
- Add courses with a course ID and course name.
- View all available courses.
- Delete courses.
- Prevent duplicate course IDs.

### Enrollment Management
- Enroll existing students in existing courses.
- View enrollment records.
- Filter enrollments by course.
- Prevent duplicate enrollments.
- Automatically remove related enrollments when a student or course is deleted.

## Prerequisites

Make sure the following software is installed:

- Node.js and npm
- MongoDB Community Edition
- A modern web browser

## Environment Configuration

The backend uses a `.env` file located in the `backend/` directory.

The file must contain:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
```

The application uses this connection string to connect to the local MongoDB database.

No manual database creation or seeding is required. The application creates the necessary collections and indexes automatically.

## Installation

### 1. Start MongoDB

Make sure MongoDB Community Edition is running.

On macOS with Homebrew, run:

```bash
brew services start mongodb-community@8.0
```

### 2. Install Backend Dependencies

From the project root, run:

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Run:

```bash
cd ../frontend
npm install
```

### 4. Return to the Project Root

```bash
cd ..
```

## Build the Application

From the main project directory, run:

```bash
npm run build
```

This command builds the Vue frontend and generates the production files inside `frontend/dist/`.

## Start the Application

After building, run:

```bash
npm start
```

The Express server connects to MongoDB and serves the production Vue application.

## Access the Application

Open a browser and navigate to:

**http://localhost:3000**

The application includes three main sections:

- Students
- Courses
- Enrollments

## Project Structure

```text
cis3339-homework1/
├── backend/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── stores/
│   │   ├── views/
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── package.json
└── README.md
```

## Database Persistence

Student, course, and enrollment records are stored in MongoDB.

Data remains saved when the application server is stopped and restarted.

The application uses MongoDB locally and does not require MongoDB Atlas or another cloud database service.