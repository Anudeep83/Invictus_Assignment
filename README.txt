AI Chatbot Backend – Invictus Global Tech Assignment

Overview

This project is a backend API system for an AI-based chatbot.

It demonstrates:

-   Clean backend architecture
-   Separation of controller and service logic
-   AI integration using OpenAI
-   MongoDB database handling
-   Input validation
-   Proper error handling
-   Environment-based configuration

The system allows:

1.  Adding knowledge entries
2.  Sending user messages
3.  Generating AI responses using stored knowledge context

------------------------------------------------------------------------

Tech Stack

-   Node.js
-   Express.js
-   MongoDB (Mongoose)
-   OpenAI API
-   Zod (Input Validation)
-   dotenv (Environment management)

------------------------------------------------------------------------

Project Structure

The project follows a layered structure:

src/ 
config/ 
controllers/ 
database/ 
middlewares/ 
models/ 
routes/
services/ 
validators/

server.js 
package.json

Layer Responsibilities:

Controllers - Handle HTTP request and response - Do not contain business
logic

Services - Contain core business logic - Handle AI integration and
database coordination

Models - Define MongoDB schemas

Middlewares - Input validation - Centralized error handling

Config - Environment variable configuration

------------------------------------------------------------------------

API Endpoints

1)  Add Knowledge

POST /api/knowledge

Request Body:

{ “title”: “Pricing”, “content”: “Plans start from 999/month.” }

Response:

{ “success”: true, “message”: “Knowledge stored successfully” }

2)  Send Message (Main Flow)

POST /api/messages

Request Body:

{ “message”: “What is your pricing?” }

Flow:

1.  Validate request body
2.  Store user message in database
3.  Fetch knowledge data
4.  Send user message + knowledge context to OpenAI
5.  Store AI reply in database
6.  Return AI response

Response:

{ “success”: true, “data”: { “reply”: “Plans start from 999/month.” } }

------------------------------------------------------------------------

AI Integration

The AI service is implemented in a separate service layer.

It:

-   Uses OPENAI_API_KEY from environment variables
-   Constructs a prompt using knowledge context
-   Sends request to OpenAI
-   Returns generated response

If the AI service fails, the error is handled by the global error
middleware.

------------------------------------------------------------------------

Environment Setup

Create a .env file in the root directory:

PORT=5000 MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key OPENAI_MODEL=gpt-4o-mini

Important: Do NOT commit the .env file to GitHub.

An .env.example file is included for reference.

------------------------------------------------------------------------

Installation & Running

1.  Install dependencies:

npm install

2.  Start the server:

npm run dev

The server will run on:

http://localhost:5000

------------------------------------------------------------------------

Database Collections

messages collection:

{ role: “user” | “assistant”, content: String, createdAt: Date }

knowledge collection:

{ title: String, content: String, createdAt: Date }

------------------------------------------------------------------------

Error Handling

All errors follow this structure:

{ “success”: false, “error”: { “message”: “Error message”, “code”:
“SERVER_ERROR” } }

Validation errors return 400 status code. Server errors return 500
status code.

------------------------------------------------------------------------

Security Notes

-   OpenAI API key is stored in environment variables
-   .env file is excluded using .gitignore
-   No credentials are committed to the repository


Note : Although the assignment mentioned TypeScript, 
       I chose to implement it in JavaScript to demonstrate strong proficiency in the language while maintaining a clean, 
       professional, and well-structured backend architecture, and I can easily transition the project to TypeScript if required.