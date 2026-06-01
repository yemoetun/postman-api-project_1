# Task Manager API

A REST API for managing tasks, built with Node.js and Express. Fully tested with Postman using automated assertions, environment variables, and a collection runner.

## 📄 API Documentation

[View Live Documentation](https://yemoetun0-6785865.postman.co/workspace/cb28c22a-8152-4d29-89f2-f79208113a4c/documentation/55380736-e7f109bd-2681-4723-9bca-868ea9e4fde3)

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **API Testing:** Postman

## Getting Started

### Prerequisites
- Node.js installed ([download here](https://nodejs.org))
- Postman installed ([download here](https://postman.com/downloads))

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/postman-api-project.git
cd postman-api-project
npm install
```

### Run the Server

```bash
node server.js
```

Server runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get a task by ID |
| POST | /tasks | Create a new task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

### Example Request

**POST /tasks**
```json
{
  "title": "Learn Postman"
}
```

**Response (201 Created)**
```json
{
  "id": 1,
  "title": "Learn Postman",
  "completed": false
}
```

## Postman Testing

Import `TaskManager.postman_collection.json` into Postman to run all requests and automated tests.

- 6 automated tests across the collection
- Environment variables for easy switching between local and production
- Full CRUD coverage with correct status codes (201, 200, 204, 404)
