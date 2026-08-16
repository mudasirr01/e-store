# Shoe Store

A full-stack e-commerce platform independently designed and developed using Next.js, React, Tailwind CSS, Node.js, Express.js, and MongoDB.

## Overview

Shoe Store is a full-stack web application with a modern frontend and a Node.js/Express backend. The project includes customer-facing shopping functionality and an admin panel for product management.

## Technologies

- Next.js
- React
- Tailwind CSS
- Node.js
- Express.js
- MongoDB

## Features

- Product browsing
- Product categories
- Shopping cart
- Admin panel
- Product management
- Product image uploads
- Multiple product images

## Project Structure

```text
e-store/
├── mbh/              # Next.js frontend
├── models/           # MongoDB models
├── routes/           # Express API routes
├── uploads/          # Product images
├── index.js          # Backend entry point
├── package.json
└── package-lock.json 

Running the Project Locally
1. Clone the repository
git clone https://github.com/mudasirr01/e-store.git
cd e-store
2. Install backend dependencies
npm install
3. Configure environment variables

Create a .env file in the project root and add the required MongoDB connection configuration.

Environment variables are not included in this repository for security reasons.

4. Start the backend
node index.js

The backend runs on port 5000 by default.

5. Start the frontend

Open another terminal:

cd mbh
npm install
npm run dev

The Next.js development server will then be available at the local address shown in the terminal.

Project Status

This project is currently available as a source-code repository. Further improvements and deployment may be added in the future.

Author
Mudasir Ali 
Software Engineer | Full-Stack Developer | MERN Stack