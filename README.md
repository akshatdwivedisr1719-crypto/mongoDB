# WhatsApp Lite – Chat Management System

A simple WhatsApp-inspired chat management web application built with **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, and **EJS**. The application lets users create, view, update, and delete chat messages.

## Features

- **View chats:** Display all messages stored in the MongoDB database.
- **Create a chat:** Add a sender, receiver, and message.
- **Update a chat:** Edit the message of an existing chat.
- **Delete a chat:** Remove a chat from the database.
- **Persistent storage:** Store chat records in MongoDB using Mongoose.
- **Server-rendered pages:** Render the interface with EJS templates.
- **Static styling:** Serve CSS files from the `public` directory.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web server and routing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side HTML templates |
| method-override | Supports PUT and DELETE form requests |
| HTML and CSS | Page structure and styling |

## Project Structure

```text
mongoDB/
├── index.js              # Express application and routes
├── init.js               # Inserts sample chat records
├── package.json          # Project metadata and dependencies
├── package-lock.json     # Locked dependency versions
├── models/
│   └── chat.js           # Mongoose chat schema and model
├── public/
│   ├── style.css         # Home page styles
│   ├── new.css           # New chat page styles
│   └── update.css        # Update page styles
└── views/
    ├── home.ejs          # Displays all chats
    ├── new.ejs           # Form to create a chat
    ├── update.ejs        # Form to edit a chat
    └── image.png         # Image asset
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (which includes npm)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community), running locally
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

## Installation and Setup

### 1. Download or clone the project

Open the project folder in your terminal or VS Code.

### 2. Install dependencies

Run this command in the folder containing `package.json`:

```bash
npm install
```

### 3. Start MongoDB

Make sure your local MongoDB server is running. The application connects to:

```text
mongodb://127.0.0.1:27017/app
```

The database name is `app`. MongoDB will create the database and collection when data is first stored.

### 4. (Optional) Insert sample chats

To insert the sample records defined in `init.js`, run:

```bash
node init.js
```

This script uses `Chat.insertMany()` to add sample messages. Run it when you want to seed the database; running it repeatedly can insert duplicate sample records.

### 5. Start the application

Run:

```bash
node index.js
```

The server listens on port **8080**. Once it is running, open:

```text
http://localhost:8080/chat
```

## Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/chat` | Display all chats |
| GET | `/chat/new` | Show the new-chat form |
| POST | `/chat/new` | Save a new chat |
| GET | `/chat/update/:id` | Show the edit form for a chat |
| PUT | `/chat/update/:id` | Update the message of a chat |
| DELETE | `/chat/delete/:id` | Delete a chat |

The HTML forms use `method-override` with the `_method` query parameter to send PUT and DELETE requests.

## Chat Data Model

Each chat document uses the following fields:

| Field | Type | Description |
|---|---|---|
| `from` | String | Name of the sender (required) |
| `to` | String | Name of the receiver (required) |
| `mssg` | String | Chat message |
| `created_at` | Date | Date and time the chat was created (required) |

The Mongoose model is defined in `models/chat.js` and is exported as `Chat`.

## How It Works

1. The Express server receives a request from the browser.
2. The route handler uses the Mongoose `Chat` model to read or modify MongoDB records.
3. Express renders the appropriate EJS template and passes data to it.
4. The browser displays the rendered page.
5. Form submissions create, update, or delete chat records in MongoDB.

## Dependencies

The project currently declares these main dependencies in `package.json`:

- `express`
- `mongoose`
- `ejs`
- `method-override`

Install their configured versions with `npm install`.

## Troubleshooting

- **MongoDB connection error:** Confirm that MongoDB is installed and its local server is running.
- **Port 8080 is already in use:** Stop the other process using the port or change the port in `index.js`.
- **Module not found:** Run `npm install` from the project directory.
- **No chats appear:** Check the MongoDB connection and, if needed, run `node init.js` to add sample records.

## Future Improvements

- Add user authentication and authorization.
- Add input validation and clearer error handling.
- Add search and filtering for chats.
- Add pagination for large chat collections.
- Move the MongoDB connection string into an environment variable.
- Add real-time messaging using WebSockets or Socket.IO.

## Author

**Akshat Dwivedi**

---

*This project is intended for learning and practicing CRUD operations with Node.js, Express.js, MongoDB, Mongoose, and EJS.*
