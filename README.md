# Admin Task Management App

This is a simple React application for managing tasks. It has two roles: Admin and User. 
Admins can create tasks and assign them to users using Drag and Drop. Users can see their own tasks and mark them as completed.

I built this using React (Vite) and Tailwind CSS. It uses LocalStorage to save data, so no backend server is needed.

## How to Run the Project

1. Open the terminal in the project folder.
2. Install the dependencies: npm install (npm i)

3. Start the app: npm run dev

4. Open the link shown in the terminal (usually http://localhost:5173).

## Login Credentials

Since there is no registration page, you can use these default accounts to test the app:

**Admin Account** (Can create tasks & drag-drop)
- Username: `admin`
- Password: `admin123`

**User Account** (Can view tasks & complete them)
- Username: `user1`
- Password: `user123`

- Username: `user2`
- Password: `user123`

=> Can create multiple user and admin through utils/storage.js

## Features

- **Login System:** separate views for Admin and Users.
- **Admin Dashboard:** - Create new tasks with title and description.
- Drag and drop tasks onto users to assign/reassign them.
- See all tasks in one place.
- **User Dashboard:** - View tasks assigned only to me.
- Button to mark tasks as "Completed".
- If you refresh the page, tasks and assignments stay there (saved in browser LocalStorage).

## Tech Stack

- React (Vite)
- Tailwind CSS (for styling)
- React DnD (for drag and drop)
- UUID (for unique task IDs)

---Thank You---