# Task Management Application

A lightning-fast, standalone React application built with Vite and Tailwind CSS to manage and track software development tasks directly in your browser.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS
- **Storage:** Browser `localStorage` (No database or backend server required!)
- **Deployment:** Ready for Vercel & Docker

<img width="1892" height="917" alt="image" src="https://github.com/user-attachments/assets/48489ea4-1df2-4988-8d89-7652bb874ebd" />


## Folder Structure
```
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
- **Glassmorphism:** Clean, modern UI utilizing Tailwind CSS.

## Prerequisites
- Node.js (v16+) (For local development)
- Docker (Optional, for container deployment)

## Installation & Local Development

```bash
cd client
npm install
npm run dev
# The application will run on http://localhost:5173
```

## Vercel Deployment Instructions

Since this app relies purely on the frontend and `localStorage`, deploying to Vercel is incredibly simple:

1. Push your code to a GitHub repository.
2. Go to Vercel and select **"Add New Project"**.
3. Import your GitHub repository.
4. **Important Settings:**
   - **Root Directory:** Edit this and select `client`. (Vercel will automatically detect Vite and set the build commands).
5. Click **Deploy**.

## Docker Deployment Instructions

A Dockerfile has been included to easily containerize and run the application using Nginx.

1. Build the Docker image from the root directory:
```bash
docker build -t task-management-app .
```

2. Run the Docker container:
```bash
docker run -p 8080:80 task-management-app
```

3. Open your browser and navigate to `http://localhost:8080`.
