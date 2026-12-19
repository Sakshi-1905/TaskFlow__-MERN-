
# TaskFlow – Personal Task Management System

## About the Project
TaskFlow is a simple and user-friendly task management website that helps users organize their daily activities, manage tasks and track their progress.

## Features
- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Set task priority (High, Medium, Low)
- Set task due dates
- Search tasks by title
- Filter tasks by status
- View total, completed and pending tasks
- Track overall progress

## Technologies Used

### Frontend
- React.js
- CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

## Project Structure
- frontend – React application
- backend – Express server and API
- models – MongoDB task model
- routes – Task API routes

## How to Run the Project

### 1. Clone the repository
git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Start the Backend
cd backend
npm install

Create a .env file inside backend:

PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

Run:
npm run dev

### 3. Start the Frontend

Open another terminal:

cd frontend
npm install
npm run dev

Open http://localhost:5173 in your browser.

## Author
Developed as a Software Developer Internship Project.
