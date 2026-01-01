# Frontend - MERN Task Manager

## Description
This is the frontend React/Vite app for the Task Manager MERN app.
It communicates with the backend API to perform CRUD operations and handle user authentication.

## Technologies
- React.js / Vite
- TailwindCSS
- Fetch API
- JWT Authentication


## Frontend Pages / Routes

| Route           | Description                             | Notes                     |
|-----------------|-----------------------------------------|---------------------------|
| `/`             | Home / Landing page                     | Redirects to login if not authenticated |
| `/login`        | User Login                               | Sends request to `/api/user/signin` |
| `/signup`       | User Registration                        | Sends request to `/api/user/signup` |
| `/dashboard`    | User Dashboard                           | Protected route; shows tasks and profile |
| `/tasks`        | Tasks page                               | CRUD operations for tasks |
| `/profile`      | User Profile                             | Fetch/update user profile from `/api/userdetails` |
This Is About Frontend