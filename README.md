# 💼 Job Application Tracker

A full-stack Job Application Tracker built with React, TypeScript, Node.js, Express, PostgreSQL, and Prisma.

## Features

- Add job applications
- Edit existing applications
- Delete applications
- Search by company name or job title
- Filter applications by status
- Dashboard statistics
- PostgreSQL database integration
- REST API backend

## Tech Stack

### Frontend

- React
- TypeScript
- Axios
- CSS

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM

### Database

- PostgreSQL

## Project Structure

```text
job-application-tracker
├── backend
├── frontend
├── README.md
└── .gitignore
```

## API Endpoints

### Get All Applications

```http
GET /applications
```

### Get Application By ID

```http
GET /applications/:id
```

### Create Application

```http
POST /applications
```

### Update Application

```http
PATCH /applications/:id
```

### Delete Application

```http
DELETE /applications/:id
```

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Future Improvements

- User authentication
- Application analytics
- Email reminders
- Deployment to cloud

## Author

Sudeep Sharma
