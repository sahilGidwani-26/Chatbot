🤖 ChatBot Application (MERN Stack)
📌 Project Overview

- This project is a rule-based chatbot application built using the MERN stack.
The chatbot responds to user queries related to greetings, programming concepts, interview questions, general knowledge, and basic conversations.

- The chatbot is designed to understand different variations of user input (e.g., java, what is java, tell me about java) and return relevant answers using keyword-based matching.

🧩 Problem Statement

The objective of this project is to build a chatbot that can:

- Interact with users in real time

- Understand different formats of similar questions

- Provide meaningful responses without using any paid AI APIs

- Store chat history for future reference

⚙️ How the Program Works

- The user enters a message in the chatbot UI.

- The message is sent to the backend via an API request.

- The backend normalizes the input text (lowercase, removes symbols).

- The chatbot compares the input with predefined keywords.

- If a matching keyword is found, the corresponding response is returned.

- If no match is found, a fallback response is shown.

- Both user messages and bot responses are stored in MongoDB.

🧠 Design Choices & Assumptions

- Keyword-based matching is used instead of AI APIs to keep the solution simple and free.

- Partial matching (includes) is implemented to handle variations in user queries.

- The chatbot assumes users may ask questions in informal language.

- MongoDB is used to store chat history for persistence.

- The project is built using standard libraries and frameworks only.


🛠️ Technologies Used
Frontend

- React.js

- CSS / Tailwind CSS

- Axios

Backend

- Node.js

- Express.js

- MongoDB

- Mongoose


📂 Project Structure

chatbot/
│
├── backend/
│   ├── controllers/
│   │   └── chatbot.message.js
│   ├── models/
│   │   ├── User.model.js
│   │   └── Bot.model.js
│   ├── routes/
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Bot.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── index.html
│
├
│
├── README.md
└── package.json

▶️ How to Run the Project
Prerequisites

Node.js (v18 recommended)

MongoDB (Local or Atlas)

npm or yarn

Backend Setup --
- cd backend
- npm install
- npm start


Frontend Setup
- cd frontend
- npm install
- npm run dev

![Uploading image.png…]()


🖥️ Features

- Real-time chat interface

- Supports multiple variations of the same question

- Clean and responsive UI

- Stores chat history in MongoDB

- Easy to extend with new keywords and responses



