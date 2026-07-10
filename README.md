# Task Management Application

> **Assignment Submission for MP Online Internship Program**
>
> This project was developed as part of the technical assignment for the MP Online Internship Program. It demonstrates proficiency in modern frontend development using React, Vite, and Tailwind CSS, with a focus on responsive UI design, state management, and browser-based data persistence.

A lightning-fast, standalone React application built with Vite and Tailwind CSS to manage and track software development tasks directly in your browser.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS
- **Storage:** Browser `localStorage` (No database or backend server required!)
- **Deployment:** Ready for Vercel & Docker

![Task Management App Screenshot](./screenshot.png)

## Folder Structure

```text
task-management/
│
├── client/           # React frontend application
├── Dockerfile        # Docker configuration for containerization
└── README.md         # Documentation
```

*(Note: Earlier backend dependencies and server files have been removed in favor of a purely frontend architecture for maximum speed and simplicity).*

## Features

- **Custom Task Titles:** Type any title you want for your tasks.
- **Task Limit:** Built-in validation limits the list to a maximum of 10 active tasks.
- **Light & Dark Theme:** Stylish toggle to seamlessly switch between light and dark modes, with persistent styling.
- **Local Storage:** Instantly saves all your data directly to your browser's memory. No loading screens, no network latency.
- **Dynamic Table:** View all submitted tasks in a beautiful, responsive table.
- **Glassmorphism UI:** Clean, modern interface built with Tailwind CSS.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## Prerequisites

- Node.js (v16+)
- Docker (Optional, for container deployment)

## Installation & Local Development

Clone the repository:

```bash
git clone https://github.com/your-username/task-management-app.git
cd task-management-app/client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Vercel Deployment Instructions

Since this application is fully frontend-based and relies on `localStorage`, deployment to Vercel is straightforward:

1. Push the project to a GitHub repository.
2. Sign in to Vercel and click **Add New Project**.
3. Import the GitHub repository.
4. Configure the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
5. Click **Deploy**.

After deployment, Vercel will generate a live URL for your application.

## Docker Deployment Instructions

A Dockerfile is included to containerize the application using Nginx.

### Build the Docker Image

```bash
docker build -t task-management-app .
```

### Run the Container

```bash
docker run -p 8080:80 task-management-app
```

### Access the Application

Open your browser and visit:

```text
http://localhost:8080
```

## Project Highlights

- Built using modern React and Vite tooling.
- Demonstrates frontend application architecture without backend dependencies.
- Uses browser local storage for persistent task management.
- Supports dark mode and responsive layouts.
- Ready for production deployment using Vercel or Docker.

## Future Enhancements

- Task categories and labels
- Due dates and reminders
- Drag-and-drop task organization
- Search and filtering functionality
- Export and import task data
- User authentication and cloud synchronization

## Author

**Yash Diwan**

Developed as part of the **MP Online Internship Program Technical Assignment**.
