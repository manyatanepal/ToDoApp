# To Do List REST API

## 1. Project Description
The To Do List REST API is a backend application developed using Node.js, Express.js and MongoDB. It allows users to create, view, update and delete tasks. The task information is stored in a MongoDB database.

## 2. Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Jest
- Postman
- Visual Studio Code

## 3. Installation Requirements
The following software is required to run this project:
- Node.js
- Visual Studio Code
- MongoDB
- MongoDB Compass
- Postman

## 4. Installation Steps
1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Navigate to the Server folder and install the required packages:
```bash
cd Server
npm install
```

## 5. Database Configuration
Create a `.env` file inside the Server folder and add the following details:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

For a local MongoDB database, you can use:

```
MONGO_URI=mongodb://127.0.0.1:27017/tasksdb
```

Replace the connection string with your own if needed. Do not upload your actual `.env` file or database password to GitHub.

## 6. Running the Server
Open the terminal inside the Server folder and run:

```bash
npm run dev
```

When the connection is successful, the terminal displays:

```
MongoDB Connected
Server running on port 5000
```

To run the tests:

```bash
npm test
```

## 7. API Endpoints
| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a task by ID |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Sample request body for creating a task:

```json
{
  "title": "Complete college assignment",
  "description": "Develop a ToDo REST API",
  "isCompleted": false,
  "dueDate": "2026-12-20"
}
```

## 8. Validation and Error Handling
- A request without a `title` returns **400 Bad Request** with the message "Task title is required".
- A request with an ID that does not exist returns **404 Not Found** with the message "Task not found".

## 9. API Testing
Postman is used to test all API endpoints. MongoDB Compass is used to view and manage the stored task records. Jest is used to test that the server is running.

## 10. Conclusion
This project demonstrates the development of a REST API using Node.js, Express.js and MongoDB. It provides task management operations such as creating, reading, updating and deleting tasks.